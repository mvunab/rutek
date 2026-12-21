import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { Camera, FileSpreadsheet, PenLine, Truck, UserRound, Users } from 'lucide-react';

type Tone = 'green' | 'amber' | 'violet' | 'blue' | 'red' | 'stone';

const CAPSULE_TONE: Record<Tone, string> = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200',
  violet: 'bg-violet-50 text-violet-700 ring-violet-200',
  blue: 'bg-primary-50 text-primary-700 ring-primary-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  stone: 'bg-stone-100 text-stone-600 ring-stone-200',
};

const DOT_TONE: Record<Tone, string> = {
  green: 'bg-emerald-500',
  amber: 'bg-amber-500',
  violet: 'bg-violet-500',
  blue: 'bg-primary-500',
  red: 'bg-red-500',
  stone: 'bg-stone-400',
};

export function Capsule({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        CAPSULE_TONE[tone],
      )}
    >
      <span className={clsx('size-1.5 rounded-full', DOT_TONE[tone])} aria-hidden />
      {children}
    </span>
  );
}

export function ProportionBar({ value, total }: { value: number; total: number }) {
  const pct = Math.round((value / total) * 100);
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-label={`${value} de ${total}`}
    >
      <div className="h-full rounded-full bg-primary-600" style={{ width: `${pct}%` }} />
    </div>
  );
}

function PreviewFrame({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="rounded-2.5xl border border-stone-200 bg-white p-5 shadow-soft sm:p-6">
      {children}
      <figcaption className="mt-4 text-xs text-stone-400">{caption}</figcaption>
    </figure>
  );
}

const IMPORT_ROWS = [
  { comuna: 'Maipú', pedidos: 42, ruta: 'R-0412' },
  { comuna: 'Puente Alto', pedidos: 37, ruta: 'R-0413' },
  { comuna: 'La Florida', pedidos: 49, ruta: 'R-0414' },
] as const;

export function PlanPreview() {
  return (
    <PreviewFrame caption="Vista de ejemplo · importación de planilla">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <FileSpreadsheet size={20} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="truncate font-mono text-sm text-stone-900">despachos_lunes.xlsx</p>
          <p className="text-xs text-stone-500">Formato del mandante reconocido</p>
        </div>
        <span className="ml-auto">
          <Capsule tone="green">Listo</Capsule>
        </span>
      </div>
      <table className="mt-5 w-full text-left text-sm">
        <thead>
          <tr className="text-xs text-stone-500">
            <th className="pb-2 font-medium">Comuna</th>
            <th className="pb-2 font-medium">Pedidos</th>
            <th className="pb-2 text-right font-medium">Ruta</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {IMPORT_ROWS.map((row) => (
            <tr key={row.ruta}>
              <td className="py-2.5 text-stone-800">{row.comuna}</td>
              <td className="py-2.5 font-mono tabular-nums text-stone-700">{row.pedidos}</td>
              <td className="py-2.5 text-right font-mono text-stone-500">{row.ruta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PreviewFrame>
  );
}

const CREW = [
  { icon: UserRound, label: 'Chofer', value: 'Juan Soto', mono: false },
  { icon: Users, label: 'Peoneta', value: 'Diego Pérez', mono: false },
  { icon: Truck, label: 'Vehículo', value: 'KJHT-42', mono: true },
] as const;

export function AssignPreview() {
  return (
    <PreviewFrame caption="Vista de ejemplo · asignación de ruta">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-stone-500">R-0412</p>
          <p className="font-semibold text-stone-900">Maipú · 42 pedidos</p>
        </div>
        <Capsule tone="blue">Sin iniciar</Capsule>
      </div>
      <ul className="mt-5 space-y-2" role="list">
        {CREW.map(({ icon: Icon, label, value, mono }) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-xl bg-surface-muted px-3 py-2.5"
          >
            <Icon size={16} className="text-stone-400" aria-hidden />
            <span className="text-sm text-stone-500">{label}</span>
            <span
              className={clsx('ml-auto text-sm font-medium text-stone-900', mono && 'font-mono')}
            >
              {value}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center justify-between text-sm text-stone-600">
        Documentos del vehículo
        <Capsule tone="green">Al día</Capsule>
      </p>
    </PreviewFrame>
  );
}

const DELIVERIES = [
  {
    address: 'Av. Pajaritos 1234',
    detail: 'Firma de Ana P. · 2 fotos',
    tone: 'green' as const,
    status: 'Entregado',
    rail: 'bg-emerald-500',
  },
  {
    address: 'Los Aromos 567',
    detail: 'Llega en la próxima parada',
    tone: 'violet' as const,
    status: 'En camino',
    rail: 'bg-violet-500',
  },
  {
    address: 'Pasaje Ñandú 89',
    detail: 'Dirección no encontrada · 1 foto',
    tone: 'red' as const,
    status: 'Rechazado',
    rail: 'bg-red-400',
  },
];

export function DeliverPreview() {
  return (
    <PreviewFrame caption="Vista de ejemplo · entregas desde la app de campo">
      <ul className="space-y-2.5" role="list">
        {DELIVERIES.map((order) => (
          <li
            key={order.address}
            className="relative overflow-hidden rounded-xl border border-stone-200 bg-white py-3 pl-5 pr-3"
          >
            <span className={clsx('absolute inset-y-0 left-0 w-1', order.rail)} aria-hidden />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-stone-900">{order.address}</p>
                <p className="mt-0.5 text-xs text-stone-500">{order.detail}</p>
              </div>
              <Capsule tone={order.tone}>{order.status}</Capsule>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-4 text-xs text-stone-500">
        <span className="inline-flex items-center gap-1.5">
          <Camera size={14} aria-hidden /> Foto
        </span>
        <span className="inline-flex items-center gap-1.5">
          <PenLine size={14} aria-hidden /> Firma
        </span>
      </div>
    </PreviewFrame>
  );
}

const VALUATION_LINES = [
  { label: 'Tarifa por entrega', amount: '$ 168.000' },
  { label: 'Bultos adicionales', amount: '$ 16.500' },
] as const;

export function ClosePreview() {
  return (
    <PreviewFrame caption="Vista de ejemplo · cierre y valorización">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold text-stone-900">Ruta R-0412</p>
        <Capsule tone="amber">2 por reintentar</Capsule>
      </div>
      <div className="mt-4 space-y-2">
        <ProportionBar value={40} total={42} />
        <p className="text-sm text-stone-600">
          <span className="font-semibold text-stone-900">40 de 42</span> pedidos entregados
        </p>
      </div>
      <dl className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-sm">
        {VALUATION_LINES.map((line) => (
          <div key={line.label} className="flex justify-between">
            <dt className="text-stone-500">{line.label}</dt>
            <dd className="font-mono tabular-nums text-stone-800">{line.amount}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t border-stone-100 pt-2 font-semibold">
          <dt className="text-stone-900">Total del cliente</dt>
          <dd className="font-mono tabular-nums text-stone-900">$ 184.500</dd>
        </div>
      </dl>
    </PreviewFrame>
  );
}
