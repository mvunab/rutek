import { Building2, LayoutDashboard, ShieldCheck, Smartphone, type LucideIcon } from 'lucide-react';
import { MOBILE_APP_DOWNLOAD_FILENAME, MOBILE_APP_DOWNLOAD_PATH } from '../../lib/mobileApp';

interface Pillar {
  icon: LucideIcon;
  audience: string;
  title: string;
  description: string;
  points: string[];
}

const PILLARS: Pillar[] = [
  {
    icon: LayoutDashboard,
    audience: 'Oficina',
    title: 'El día completo a la vista',
    description:
      'Rutas en curso, pedidos pendientes y flota en un solo panel. Sabes dónde actuar sin pedir reportes por chat.',
    points: ['Mapa de pedidos por estado', 'Alertas de flota por vencer', 'Historial por cliente'],
  },
  {
    icon: Smartphone,
    audience: 'Terreno',
    title: 'Una mano, un vistazo',
    description:
      'Choferes y peonetas ven solo su ruta del día, en orden. Marcar una entrega toma segundos, incluso con señal débil.',
    points: ['Ruta ordenada por parada', 'Foto y firma desde el celular', 'Motivos de rechazo a mano'],
  },
  {
    icon: ShieldCheck,
    audience: 'Mandantes y destinatarios',
    title: 'Confianza que se comparte',
    description:
      'Cada envío tiene un enlace de seguimiento y cada entrega su evidencia. Responder un reclamo deja de ser una búsqueda.',
    points: ['Seguimiento sin crear cuenta', 'Evidencia por pedido', 'Valorización según tarifa'],
  },
];

const PROOF_POINTS = [
  { icon: Building2, text: 'Cada empresa opera con sus datos aislados' },
  { icon: Smartphone, text: 'App Android para el equipo en terreno' },
  { icon: ShieldCheck, text: 'Acceso por rol: oficina, chofer y peoneta' },
] as const;

export function LandingPillars() {
  return (
    <section id="beneficios" className="scroll-mt-16 border-y border-stone-200 bg-canvas-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">
            Para todo el equipo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 text-balance sm:text-4xl">
            Menos fricción en la oficina, más control en la calle
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3" role="list">
          {PILLARS.map(({ icon: Icon, audience, title, description, points }) => (
            <li
              key={audience}
              className="flex flex-col rounded-2.5xl border border-stone-200 bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-soft"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700" aria-hidden>
                <Icon size={20} />
              </span>
              <p className="mt-5 text-xs font-semibold text-stone-500">{audience}</p>
              <h3 className="mt-1 text-lg font-semibold text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{description}</p>
              <ul className="mt-5 space-y-2 border-t border-stone-100 pt-4" role="list">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-stone-700">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary-500" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              {audience === 'Terreno' && (
                <a
                  href={MOBILE_APP_DOWNLOAD_PATH}
                  download={MOBILE_APP_DOWNLOAD_FILENAME}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded text-sm font-semibold text-primary-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  Descargar app Android
                </a>
              )}
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-600" role="list">
          {PROOF_POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-2">
              <Icon size={16} className="text-stone-400" aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
