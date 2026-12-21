import { useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import { clsx } from 'clsx';
import { Check, ClipboardList, PackageCheck, Receipt, UsersRound, type LucideIcon } from 'lucide-react';
import { AssignPreview, ClosePreview, DeliverPreview, PlanPreview } from './LandingPreviews';

interface DayStep {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  Preview: ComponentType;
}

const DAY_STEPS: DayStep[] = [
  {
    id: 'planifica',
    label: 'Planifica',
    icon: ClipboardList,
    title: 'Carga la planilla y arma las rutas',
    description:
      'Sube el Excel de cada mandante tal como llega. Rutek reconoce el formato, revisa errores antes de guardar y reparte los pedidos en rutas.',
    points: [
      'Formatos guardados por cliente',
      'Vista previa con errores marcados',
      'Rutas por comuna o rango',
    ],
    Preview: PlanPreview,
  },
  {
    id: 'asigna',
    label: 'Asigna',
    icon: UsersRound,
    title: 'Pon a cada ruta su equipo y su vehículo',
    description:
      'Asigna chofer, peoneta y vehículo en una sola acción. Si la revisión técnica o el seguro están por vencer, lo ves antes de salir.',
    points: [
      'Asignación por lote',
      'Flota con documentos y vencimientos',
      'Cada persona ve solo sus rutas',
    ],
    Preview: AssignPreview,
  },
  {
    id: 'entrega',
    label: 'Entrega',
    icon: PackageCheck,
    title: 'Cada parada deja evidencia',
    description:
      'Desde la app Android, el equipo marca la entrega con foto y firma, o registra el rechazo con su motivo. La oficina lo ve al instante.',
    points: [
      'Foto y firma de quien recibe',
      'Rechazos con motivo y foto',
      'Estado en vivo en el panel',
    ],
    Preview: DeliverPreview,
  },
  {
    id: 'cierra',
    label: 'Cierra',
    icon: Receipt,
    title: 'Cierra el día con números claros',
    description:
      'Al terminar, cada ruta muestra cuánto se entregó y cuánto vale para el cliente según su tarifa. Lo pendiente queda listo para reintentar.',
    points: [
      'Valorización por cliente',
      'Reportes con evidencia para el mandante',
      'Pendientes visibles al día siguiente',
    ],
    Preview: ClosePreview,
  },
];

export function LandingDayFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = DAY_STEPS[activeIndex];
  const lastIndex = DAY_STEPS.length - 1;

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyMoves: Record<string, number> = {
      ArrowRight: activeIndex === lastIndex ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? lastIndex : activeIndex - 1,
      Home: 0,
      End: lastIndex,
    };
    const next = keyMoves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    handleSelect(next);
  };

  return (
    <section id="como-funciona" className="scroll-mt-16 bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">
            Un día de reparto
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 text-balance sm:text-4xl">
            De la planilla del mandante al cierre, sin perder el hilo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Cuatro momentos que hoy viven en planillas, llamadas y chats. En Rutek ocurren en un
            mismo lugar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Etapas del día de reparto"
          className="mt-12 grid grid-cols-4"
        >
          {DAY_STEPS.map((step, index) => {
            const isCurrent = index === activeIndex;
            const isDone = index < activeIndex;
            const Icon = step.icon;
            return (
              <div key={step.id} className="relative flex flex-col items-center">
                {index > 0 && (
                  <span
                    className={clsx(
                      'absolute right-1/2 top-6 h-0.5 w-full -translate-y-1/2 transition-colors duration-300',
                      index <= activeIndex ? 'bg-primary-600' : 'bg-stone-300',
                    )}
                    aria-hidden
                  />
                )}
                <button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`paso-${step.id}`}
                  aria-selected={isCurrent}
                  aria-controls="paso-panel"
                  tabIndex={isCurrent ? 0 : -1}
                  onClick={() => handleSelect(index)}
                  onKeyDown={handleKeyDown}
                  className="group relative z-10 flex cursor-pointer flex-col items-center gap-2.5 rounded-xl px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                >
                  <span
                    className={clsx(
                      'flex size-12 items-center justify-center rounded-full border-2 transition-colors duration-200',
                      isCurrent && 'border-primary-600 bg-primary-600 text-white shadow-md shadow-primary-600/25',
                      isDone && 'border-primary-600 bg-primary-50 text-primary-700',
                      !isCurrent && !isDone && 'border-stone-300 bg-white text-stone-400 group-hover:border-stone-400 group-hover:text-stone-600',
                    )}
                  >
                    {isDone ? <Check size={18} strokeWidth={2.5} aria-hidden /> : <Icon size={20} aria-hidden />}
                  </span>
                  <span
                    className={clsx(
                      'text-sm font-semibold transition-colors',
                      isCurrent ? 'text-stone-900' : 'text-stone-500 group-hover:text-stone-700',
                    )}
                  >
                    {step.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div
          key={active.id}
          id="paso-panel"
          role="tabpanel"
          aria-labelledby={`paso-${active.id}`}
          className="mt-12 grid items-center gap-10 motion-safe:animate-page-enter lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <p className="font-mono text-xs text-stone-400">
              {String(activeIndex + 1).padStart(2, '0')} / {String(DAY_STEPS.length).padStart(2, '0')}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-stone-600">{active.description}</p>
            <ul className="mt-6 space-y-2.5" role="list">
              {active.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-stone-700">
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary-50 text-primary-700" aria-hidden>
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <active.Preview />
        </div>
      </div>
    </section>
  );
}
