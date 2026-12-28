// src/components/EventInfo.tsx

import {
  Calendar,
  MapPin,
  Trophy,
  Clock,
  Mountain,
  Droplets,
  Info,
  Trash2,
  ShieldCheck,
  Waves,
  Maximize2,
  Ticket,
  VolumeX,
  QrCode,
  Car,
  Users,
  Award,
  Play,
} from 'lucide-react';
import { motion } from 'framer-motion';

const InfoRow = ({ icon, title, text }: any) => (
  <div className="flex items-start gap-5">
    <div className="text-emerald-500 mt-1">{icon}</div>
    <div>
      <h4 className="text-[10px] font-black uppercase text-zinc-500 tracking-widest mb-1">{title}</h4>
      <p className="text-white font-bold text-xl leading-tight">{text}</p>
    </div>
  </div>
);

const CheckItem = ({ text, icon }: any) => (
  <div className="flex items-center gap-3 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800 shadow-sm">
    <span className="text-emerald-500 shrink-0">{icon}</span>
    <span className="text-xs font-bold text-zinc-300">{text}</span>
  </div>
);

interface EventInfoProps {
  images: string[];
  setSelectedImg: (img: string) => void;
}

export default function EventInfo({ images, setSelectedImg }: EventInfoProps) {
  return (
    <div className="w-full lg:flex-1 min-w-0 space-y-16">
      <section>
        <h2 className="text-2xl font-black uppercase italic mb-6 border-b border-zinc-900 pb-2 text-zinc-500">
          Descrição do evento
        </h2>
        <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
          <p className="text-white font-bold italic">Trilha Chã da Peroba — Aldeia</p>
          <p>
            Que tal começar 2027 longe da rotina e com a energia lá em cima? Para abrir a temporada com a{' '}
            <strong className="text-white">primeira trilha do ano</strong>, o projeto{' '}
            <span className="text-emerald-500 font-bold">Vem Para Trilha</span> preparou uma manhã inesquecível de imersão na mata em Aldeia — perfeita para respirar ar puro, superar limites e viver boas companhias.
          </p>
          <p>
            O trajeto conta com <strong className="text-white">11 km de percurso</strong> (nível médio para difícil), combinando o desafio da caminhada com paisagens de tirar o fôlego e paradas refrescantes para banho de rio ao longo do caminho.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-black uppercase italic mb-6 text-zinc-500 tracking-widest">
            Explore o Cenário
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((media, i) => {
              const isVideo = media.endsWith('.mp4');
              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group shadow-lg border border-zinc-900 bg-zinc-900"
                  onClick={() => setSelectedImg(media)}
                >
                  {isVideo ? (
                    <>
                      <video
                        src={media}
                        muted
                        loop
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm p-2 rounded-full border border-white/20">
                        <Play className="text-emerald-400 fill-emerald-400" size={14} />
                      </div>
                    </>
                  ) : (
                    <img
                      src={media}
                      alt={`Cenário da Trilha Chã da Peroba — Aldeia ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    {isVideo ? (
                      <Play className="text-white fill-white" size={28} />
                    ) : (
                      <Maximize2 className="text-white" size={24} />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="col-span-full">
          <h2 className="text-2xl font-black uppercase italic mb-6 border-b border-zinc-900 pb-2 text-zinc-500">
            Sobre o evento
          </h2>
        </div>
        <InfoRow icon={<Calendar />} title="Data" text="24 de janeiro de 2027" />
        <InfoRow icon={<Clock />} title="Horário" text="Concentração 06:30 | Saída 07:00" />
        <a
          href="https://www.google.com/maps/search/?api=1&query=Posto+BR+Estrada+de+Aldeia+Km+5+Camaragibe+PE"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition-opacity"
        >
          <InfoRow
            icon={<MapPin className="text-emerald-500" />}
            title="Ponto de Encontro"
            text="Em frente ao Posto BR — Estrada de Aldeia, Km 5"
          />
        </a>
        <InfoRow icon={<Mountain />} title="Percurso e Nível" text="11 km • Médio para difícil" />
        <InfoRow icon={<Trophy />} title="Investimento (1º Lote)" text="R$ 60 Individual | R$ 110 Casadinha (R$ 55 cada)" />
        <InfoRow icon={<Award />} title="Incluso" text="Guia e medalha de participação" />
      </section>

      <section>
        <h2 className="text-2xl font-black uppercase italic mb-6 border-b border-zinc-900 pb-2 text-zinc-500">
          O QUE LEVAR? (RECOMENDAÇÕES)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CheckItem icon={<Droplets />} text="Água (pelo menos 1,5 litro)" />
          <CheckItem icon={<ShieldCheck />} text="Protetor solar e repelente" />
          <CheckItem icon={<Waves />} text="Roupa de banho e toalha" />
          <CheckItem icon={<Info />} text="Boné ou chapéu" />
          <CheckItem icon={<Mountain />} text="Calçados confortáveis para trilha" />
          <CheckItem icon={<Trash2 />} text="Sacola para seu lixo" />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-black uppercase italic mb-6 text-emerald-500 tracking-tighter">
          INFORMAÇÕES IMPORTANTES
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <Ticket className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">Investimento (1º Lote)</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                <strong className="text-white">R$ 60,00</strong> (Individual) ou{' '}
                <strong className="text-white">R$ 110,00</strong> na Casadinha (R$ 55,00 por pessoa). Vagas limitadas.
              </p>
            </div>
          </div>

          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <Car className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">Transporte e Ponto de Encontro</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Não haverá transporte incluso. Cada participante vai por conta própria até o ponto de encontro:{' '}
                <strong className="text-white">em frente ao Posto BR da Estrada de Aldeia, Km 5</strong>.
              </p>
            </div>
          </div>

          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <Users className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">Crianças</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Crianças são permitidas, desde que consigam acompanhar o ritmo e o percurso de 11 km (médio para difícil).
              </p>
            </div>
          </div>

          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <Award className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">O que está incluso</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Acompanhamento de guia durante todo o percurso e medalha de participação ao final da trilha.
              </p>
            </div>
          </div>

          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <VolumeX className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">Som e Natureza</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Não é permitido o uso de caixas de som em volume alto.
              </p>
            </div>
          </div>

          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex gap-5">
            <QrCode className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-2 tracking-widest">Pagamento via PIX</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Confirmação automática via PIX. Acréscimo de taxa de <strong className="text-emerald-500">R$ 1,00</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}