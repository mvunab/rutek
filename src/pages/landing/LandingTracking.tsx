import { clsx } from 'clsx';
import { Check, Home, PackageCheck, Truck } from 'lucide-react';
import { ProportionBar } from './LandingPreviews';

const TRACKING_STEPS = [
  { label: 'Confirmado', icon: PackageCheck },
  { label: 'En ruta', icon: Truck },
  { label: 'Cerca de ti', icon: Truck },
  { label: 'Entregado', icon: Home },
] as const;

const CURRENT_STEP = 2;

const TRACKING_POINTS = [
  'Un enlace por pedido o por ruta, para enviar por correo o WhatsApp',
  'Se abre en el celular, sin descargar nada ni crear cuenta',
  'Muestra la evidencia de entrega cuando el pedido se cierra',
] as const;

export function LandingTracking() {
  return (
    <section id="seguimiento" className="scroll-mt-16 bg-canvas py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">
            Seguimiento público
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 text-balance sm:text-4xl">
            Quien espera el envío también sabe dónde va
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Menos llamadas de “¿dónde está mi pedido?”. El destinatario ve el avance real de la
            ruta y tu mandante recibe la misma información.
          </p>
          <ul className="mt-6 space-y-3" role="list">
            {TRACKING_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-stone-700 sm:text-base">
                <span
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700"
                  aria-hidden
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <figure className="rounded-3xl bg-primary-800 p-3 shadow-soft-lg sm:p-4">
          <div className="rounded-2.5xl bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-800">
                  Tu envío
                </p>
                <p className="mt-1 font-mono text-sm text-stone-500">Pedido 88213</p>
              </div>
              <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800">
                Llega hoy
              </span>
            </div>

            <ol className="mt-7 grid grid-cols-4" aria-label="Avance del envío">
              {TRACKING_STEPS.map((step, index) => {
                const isDone = index < CURRENT_STEP;
                const isCurrent = index === CURRENT_STEP;
                const Icon = step.icon;
                return (
                  <li
                    key={step.label}
                    className="relative flex flex-col items-center gap-2 text-center"
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {index > 0 && (
                      <span
                        className={clsx(
                          'absolute right-1/2 top-5 h-0.5 w-full -translate-y-1/2',
                          index <= CURRENT_STEP ? 'bg-primary-800' : 'bg-primary-100',
                        )}
                        aria-hidden
                      />
                    )}
                    <span
                      className={clsx(
                        'relative z-10 flex size-10 items-center justify-center rounded-full border-2',
                        isCurrent && 'border-primary-800 bg-primary-800 text-white',
                        isDone && 'border-primary-800 bg-primary-50 text-primary-800',
                        !isCurrent && !isDone && 'border-primary-100 bg-white text-primary-200',
                      )}
                    >
                      {isDone ? <Check size={16} strokeWidth={2.5} aria-hidden /> : <Icon size={16} aria-hidden />}
                    </span>
                    <span
                      className={clsx(
                        'text-xs font-medium',
                        isCurrent ? 'text-stone-900' : 'text-stone-500',
                      )}
                    >
                      {step.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-7 space-y-2 rounded-2xl bg-surface-muted p-4">
              <p className="flex items-baseline justify-between gap-3 text-sm text-stone-600">
                Tu pedido viene en las próximas paradas
                <span className="font-semibold tabular-nums text-stone-900">75%</span>
              </p>
              <ProportionBar value={18} total={24} />
            </div>
          </div>
          <figcaption className="px-2 pt-3 text-xs text-primary-100/80">
            Vista de ejemplo · así lo ve el destinatario
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
