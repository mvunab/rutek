import type { Ref } from 'react';
import { ArrowDown, Check, Download, Navigation } from 'lucide-react';
import { LoginForm } from '../../components/auth/LoginForm';
import { MOBILE_APP_DOWNLOAD_FILENAME, MOBILE_APP_DOWNLOAD_PATH } from '../../lib/mobileApp';

const HERO_HIGHLIGHTS = [
  'Del Excel del mandante a rutas asignadas, sin volver a digitar',
  'Foto, firma y motivo de rechazo en cada entrega',
  'Enlace de seguimiento para el destinatario, sin crear cuenta',
] as const;

const ENTER = 'motion-safe:opacity-0 motion-safe:animate-page-enter';

interface LandingHeroProps {
  emailInputRef: Ref<HTMLInputElement>;
  onLoginSuccess: (isSuperAdmin: boolean) => void;
}

export function LandingHero({ emailInputRef, onLoginSuccess }: LandingHeroProps) {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-primary-950">
      <img
        src="/login-hero.png"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover object-[center_62%]"
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-950 from-25% via-primary-950/90 via-55% to-primary-900/55"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-primary-950/80 to-transparent"
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-0 lg:py-24">
        <div className="text-white lg:self-end">
          <p
            className={`${ENTER} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-200`}
          >
            Operaciones de última milla
          </p>
          <h1
            className={`${ENTER} mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl [animation-delay:80ms]`}
          >
            Cada entrega,
            <span className="block text-primary-300">con rumbo claro.</span>
          </h1>
          <p
            className={`${ENTER} mt-5 max-w-xl text-base leading-relaxed text-white/80 text-pretty sm:text-lg [animation-delay:160ms]`}
          >
            Rutek ordena el día de tu empresa de reparto: carga los pedidos de cada mandante, arma
            rutas, asigna equipo y vehículo, y sigue cada entrega con evidencia hasta el cierre.
          </p>
        </div>

        <div className="text-white lg:col-start-1 lg:row-start-2 lg:self-start">
          <ul
            className={`${ENTER} space-y-3 border-t border-white/15 pt-6 lg:mt-8 [animation-delay:240ms]`}
            role="list"
          >
            {HERO_HIGHLIGHTS.map((text) => (
              <li key={text} className="flex items-start gap-3 text-sm text-white/90 sm:text-base">
                <span
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-400/20 text-primary-200"
                  aria-hidden
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <a
            href="#como-funciona"
            className={`${ENTER} mt-8 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-primary-200 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 [animation-delay:320ms]`}
          >
            Conoce cómo funciona
            <ArrowDown size={16} aria-hidden />
          </a>
        </div>

        <div
          id="acceso"
          className={`${ENTER} row-start-2 scroll-mt-24 rounded-3xl bg-white p-6 shadow-2xl shadow-primary-950/40 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center [animation-delay:200ms]`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">
            Acceso a tu panel
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
            Ingresa a tu operación
          </h2>
          <p className="mt-1 mb-6 text-sm text-stone-500">
            Usa la cuenta que te entregó tu empresa.
          </p>

          <LoginForm
            emailInputRef={emailInputRef}
            onSuccess={onLoginSuccess}
            submitLabel="Ingresar al panel"
          />

          <div className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm">
            <p className="flex items-start gap-2.5 text-stone-600">
              <Navigation size={16} className="mt-0.5 shrink-0 text-stone-400" aria-hidden />
              <span>
                ¿Esperas un envío? Abre el enlace de seguimiento que te llegó; no necesitas cuenta.
              </span>
            </p>
            <p className="flex items-start gap-2.5 text-stone-600">
              <Download size={16} className="mt-0.5 shrink-0 text-stone-400" aria-hidden />
              <span>
                ¿Repartes en terreno?{' '}
                <a
                  href={MOBILE_APP_DOWNLOAD_PATH}
                  download={MOBILE_APP_DOWNLOAD_FILENAME}
                  className="font-semibold text-primary-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
                >
                  Descarga la app Android
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
