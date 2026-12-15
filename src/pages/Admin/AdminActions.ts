// @ts-nocheck
// src/pages/Admin/AdminActions.ts

export const chamarNoWhatsApp = (telefone: string, nome: string, pago: boolean) => {
  // Pega apenas os números
  let fone = (telefone || '').replace(/\D/g, '');

  // Remove o zero inicial se houver
  if (fone.startsWith('0')) fone = fone.substring(1);

  // Adiciona DDD e código do país conforme o tamanho
  if (fone.length === 8 || fone.length === 9) {
    fone = '5581' + fone;
  } else if (fone.length === 10 || fone.length === 11) {
    fone = '55' + fone;
  }

  if (!fone || fone.length < 12) {
    alert(`O telefone salvo para ${nome || 'este participante'} (${telefone}) está inválido ou incompleto.`);
    return;
  }

  const nomeFormatado = nome || '';
  const linkGrupo = 'https://chat.whatsapp.com/H5DWJOz0wcC2PntYSq1t8y';

  // 👉 MENSAGEM PARA QUEM PAGOU (CONFIRMAÇÃO DE INSCRIÇÃO)
  const txtPago = `Fala, ${nomeFormatado}! Tudo bem? ⛰️🔥

Sua inscrição na *Trilha Aldeia dos Câmaras* está *CONFIRMADA*!

📌 *Detalhes do evento:*
📅 Data: 24/01/2027 (Domingo)
⏰ Concentração: 06h30 | Saída: 07h00
📍 Local: Aldeia, Camaragibe - PE
🥾 Percurso: 11 km (Médio para difícil)
🏅 Incluso: Guia + Medalha de participação

👉 Entre no nosso grupo oficial para receber a localização exata do ponto de encontro e os avisos da trilha:
${linkGrupo}

Qualquer dúvida, pode chamar por aqui. Nos vemos na trilha! 🌿🤝`;

  // 👉 MENSAGEM PARA QUEM NÃO PAGOU (LEMBRETE DE PAGAMENTO)
  const txtPendente = `Fala, ${nomeFormatado}! Tudo bem? ⛰️

Vi aqui que você iniciou sua inscrição na *Trilha Aldeia dos Câmaras* (24/01/2027), mas o pagamento via PIX ainda ficou pendente.

As vagas do *1º Lote* (R$ 60 individual / R$ 110 casadinha) são limitadas! Se precisar de ajuda para gerar um novo PIX ou tirar alguma dúvida sobre o percurso, é só me chamar por aqui. 🤝`;

  window.open(`https://wa.me/${fone}?text=${encodeURIComponent(pago ? txtPago : txtPendente)}`, '_blank');
};

export const exportarCSV = (dados: any[], tipo: 'SOS' | 'COMPLETA' | 'ESPERA') => {
  if (!dados || dados.length === 0) return alert('Nenhum dado para exportar!');

  let headers: string[] = [];
  let rows: string[] = [];
  let filename = '';

  if (tipo === 'SOS') {
    headers = ['Nome Completo', 'Contato de Emergência'];
    rows = dados
      .filter((p) => p.pago)
      .map((p) => `"${p.nome || ''}";"${p.contato_emergencia || 'Não informado'}"`);
    filename = 'Lista_SOS_Aldeia_dos_Camaras';
  } else if (tipo === 'COMPLETA') {
    headers = ['Nome Completo', 'WhatsApp', 'CPF', 'Contato de Emergência', 'Status'];
    rows = dados.map(
      (p) =>
        `"${p.nome || ''}";"${p.telefone || ''}";"${p.cpf || ''}";"${p.contato_emergencia || ''}";"${p.pago ? 'PAGO' : 'PENDENTE'}"`
    );
    filename = 'Inscritos_Geral_Aldeia_dos_Camaras';
  } else {
    headers = ['Nome na Espera', 'WhatsApp', 'Data de Cadastro'];
    rows = dados.map(
      (p) =>
        `"${p.nome || ''}";"${p.telefone || ''}";"${p.created_at ? new Date(p.created_at).toLocaleDateString('pt-BR') : ''}"`
    );
    filename = 'Lista_Espera_VIP_Aldeia_dos_Camaras';
  }

  const content = [headers.join(';'), ...rows].join('\n');
  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute(
    'download',
    `${filename}_${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};