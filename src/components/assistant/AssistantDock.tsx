import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Paperclip, X } from 'lucide-react';
import { api, ApiError, isHttpError, isNetworkError } from '../../lib/api';
import type { MappingSource, PreparedImport } from '../../store/useRouteImportStore';
import { Button } from '../ui/Button';
import { useRouteStore } from '../../store/useRouteStore';
import { useOrderStore } from '../../store/useOrderStore';

interface AgentStep {
  agente: string;
  tool: string;
  ok: boolean;
  needs_confirmation?: boolean;
  vista?: string | null;
  route_id?: string | null;
  order_id?: string | null;
  client_id?: string | null;
  resumen?: string | null;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  steps?: AgentStep[];
}

const CONFIRM = 'Sí, confirmo la acción propuesta. Ejecútala.';
const CANCEL_USER = 'Cancelo la acción propuesta. No la ejecutes.';
const CANCEL_ASSISTANT = 'De acuerdo. No asigné nada.';

const ACTIONS: { label: string; message: string }[] = [
  { label: 'Resumen', message: 'Dame el resumen operativo: pedidos, rutas activas y conteo por estado.' },
  { label: 'Rutas', message: 'Lista las rutas con estado, guía interna, distancia y duración.' },
  { label: 'Pedidos', message: 'Muéstrame los pedidos pendientes y en ruta, con destino, chofer y vehículo.' },
  { label: 'Asignar a la ruta', message: 'Quiero asignar chofer, peoneta y vehículo a los pedidos de una ruta. Pregúntame cuál y propón el cambio antes de escribir.' },
  { label: 'Mover pedido', message: 'Quiero mover un pedido a otra ruta. Pregúntame cuál y propón el cambio antes de escribir.' },
];

type ExcelPhase = 'mapeando' | 'listo' | 'creando' | 'creada' | 'descartada' | 'error';

interface ExcelFollowUp {
  phase: ExcelPhase;
  name: string;
  file: File | null;
  prepared: PreparedImport | null;
  routeNumber: string;
  error: string | null;
  createdRouteId: string | null;
  ordersCreated: number | null;
}

const SOURCE_LABEL: Record<MappingSource, string> = {
  template: 'Plantilla guardada',
  agent: 'Mapeo del asistente',
  automatic: 'Lectura automática del archivo',
};

function importError(error: unknown, fallback: string): string {
  if (isNetworkError(error)) return 'No se pudo conectar al servidor.';
  if (error instanceof ApiError) {
    try {
      const parsed = JSON.parse(error.body) as { message?: string | string[] };
      if (typeof parsed.message === 'string') return parsed.message;
      if (Array.isArray(parsed.message)) return parsed.message.join(' · ');
    } catch {
      /* el cuerpo no es JSON */
    }
    return error.body || fallback;
  }
  return fallback;
}

function lastNeedsConfirmation(messages: ChatMessage[]): boolean {
  const last = messages[messages.length - 1];
  return last?.role === 'assistant' && !!last.steps?.some((step) => step.needs_confirmation);
}

function chatErrorMessage(error: unknown): string {
  if (isHttpError(error) && error.status === 403) return 'El asistente es solo de backoffice.';
  if (isHttpError(error) && (error.status === 502 || error.status === 503)) {
    return 'El asistente no está disponible.';
  }
  return 'No pude consultar al asistente. Intenta de nuevo.';
}

function destinationFor(step: AgentStep): string | null {
  if (step.route_id) return `/rutas?ruta=${encodeURIComponent(step.route_id)}`;
  if (step.client_id) return `/clientes/${encodeURIComponent(step.client_id)}`;
  if (step.vista) return step.vista;
  const fallback: Record<string, string> = {
    resumen_operacion: '/dashboard',
    listar_rutas: '/rutas',
    detalle_ruta: '/rutas',
    bitacora_ruta: '/rutas',
    asignar_equipo_ruta: '/rutas',
    buscar_pedidos: '/rutas',
    detalle_pedido: '/rutas',
    mover_pedido: '/rutas',
    asignar_equipo_pedido: '/rutas',
    buscar_clientes: '/clientes',
    detalle_cliente: '/clientes',
    listar_vehiculos: '/vehiculos',
    listar_trabajadores: '/usuarios',
    pedidos_por_comuna: '/rutas',
  };
  return fallback[step.tool] ?? null;
}

export function AssistantDock() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [glossTick, setGlossTick] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [excel, setExcel] = useState<ExcelFollowUp | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const pending = lastNeedsConfirmation(messages);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, sending, open, excel?.phase]);

  async function uploadExcel(file: File) {
    const name = file.name.toLowerCase();
    if (!name.endsWith('.xlsx') && !name.endsWith('.xls')) {
      setError('Solo se aceptan fichas .xlsx o .xls.');
      return;
    }
    setOpen(true);
    setGlossTick((tick) => tick + 1);
    setError(null);
    setExcel({
      phase: 'mapeando',
      name: file.name,
      file,
      prepared: null,
      routeNumber: '',
      error: null,
      createdRouteId: null,
      ordersCreated: null,
    });
    navigate('/rutas');
    try {
      const form = new FormData();
      form.append('file', file);
      const prepared = await api.postForm<PreparedImport>('/route-import/prepare', form);
      setExcel({
        phase: 'listo',
        name: file.name,
        file,
        prepared,
        routeNumber: String(prepared.preview.route_number ?? '').replace(/\D/g, ''),
        error: null,
        createdRouteId: null,
        ordersCreated: null,
      });
    } catch (err) {
      setExcel((current) =>
        current
          ? { ...current, phase: 'error', error: importError(err, 'No se pudo leer la ficha.') }
          : current,
      );
    }
  }

  async function confirmExcel() {
    if (!excel?.file || !excel.prepared || excel.phase === 'creando') return;
    const sequence = excel.routeNumber.trim();
    if (!/^[1-9]\d*$/.test(sequence)) {
      setExcel({ ...excel, error: 'Indica un número de ruta entero, mayor que cero.' });
      return;
    }
    setExcel({ ...excel, phase: 'creando', error: null });
    try {
      const form = new FormData();
      form.append('file', excel.file);
      if (excel.prepared.mapping) form.append('mapping', JSON.stringify(excel.prepared.mapping));
      const params = new URLSearchParams();
      params.set('route_name', excel.name.replace(/\.(xlsx|xls)$/i, '').trim());
      params.set('route_number', sequence);
      if (excel.prepared.preview.route_date) params.set('route_date', excel.prepared.preview.route_date);
      if (excel.prepared.preview.driver_name_hint) {
        params.set('driver_name_hint', excel.prepared.preview.driver_name_hint);
      }
      if (excel.prepared.source === 'template' && excel.prepared.format_id) {
        params.set('format_id', excel.prepared.format_id);
      }
      if (excel.prepared.source !== 'template') params.set('skip_format', '1');
      const created = await api.postForm<{ route_id: string; orders_created: number }>(
        `/route-import/confirm?${params.toString()}`,
        form,
      );
      setExcel({
        ...excel,
        phase: 'creada',
        file: null,
        error: null,
        createdRouteId: created.route_id,
        ordersCreated: created.orders_created,
      });
      navigate(`/rutas?ruta=${encodeURIComponent(created.route_id)}`);
      void useRouteStore.getState().fetchRoutes();
      void useOrderStore.getState().fetchOrders();
    } catch (err) {
      setExcel({
        ...excel,
        phase: 'listo',
        error: importError(err, 'No se pudo crear la ruta.'),
      });
    }
  }

  function discardExcel() {
    setExcel((current) =>
      current && current.phase !== 'creada'
        ? { ...current, phase: 'descartada', file: null, error: null }
        : current,
    );
  }

  function reveal(steps: AgentStep[] | undefined) {
    const target = [...(steps ?? [])].reverse().map(destinationFor).find(Boolean);
    if (!target) return;
    navigate(target);
    void useRouteStore.getState().fetchRoutes();
    void useOrderStore.getState().fetchOrders();
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || sending) return;
    const history = messages.map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { role: 'user', content: message }]);
    setDraft('');
    setError(null);
    setSending(true);
    try {
      const response = await api.post<{ reply: string; steps: AgentStep[] }>('/agent/chat', {
        message,
        history,
      });
      const steps = response.steps ?? [];
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: response.reply, steps },
      ]);
      reveal(steps.filter((step) => !step.needs_confirmation));
    } catch (err) {
      setError(chatErrorMessage(err));
    } finally {
      setSending(false);
    }
  }

  function cancelProposal() {
    if (sending || !pending) return;
    setMessages((current) => [
      ...current,
      { role: 'user', content: CANCEL_USER },
      { role: 'assistant', content: CANCEL_ASSISTANT },
    ]);
    setError(null);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div key={glossTick} className="assistant-gloss-frame rounded-[18px] p-[2px]">
        <section
          aria-label="Asistente"
          className="flex h-[min(36rem,calc(100vh-6rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-surface shadow-sidebar dark:border-stone-700 dark:bg-stone-900"
        >
          <header className="flex items-center justify-between border-b border-stone-200 px-4 py-3 dark:border-stone-700">
            <div>
              <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">Asistente</p>
              <p className="text-xs text-stone-500">Propone, abre la vista y espera tu aprobación.</p>
            </div>
            <button
              type="button"
              className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
              aria-label="Cerrar asistente"
              onClick={() => setOpen(false)}
            >
              <X size={16} />
            </button>
          </header>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3" aria-live="polite">
            {messages.length === 0 && (
              <p className="text-sm text-stone-700 dark:text-stone-200">
                Hola, ¿cómo puedo ayudarte hoy?
              </p>
            )}
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={message.role === 'user' ? 'flex justify-end' : ''}>
                <div
                  className={
                    message.role === 'user'
                      ? 'max-w-[90%] rounded-2xl bg-primary-700 px-3 py-2 text-sm text-white'
                      : 'text-sm text-stone-800 dark:text-stone-100'
                  }
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.steps && message.steps.length > 0 && (
                    <ol className="mt-2 space-y-2">
                      {message.steps.map((step, stepIndex) => {
                        const place = destinationFor(step);
                        return (
                          <li
                            key={`${step.tool}-${stepIndex}`}
                            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-700 dark:bg-stone-800"
                          >
                            <p className="text-xs font-medium text-stone-800 dark:text-stone-100">
                              {step.resumen || step.tool}
                            </p>
                            <p className="mt-0.5 text-[11px] text-stone-500">
                              {step.needs_confirmation
                                ? 'Pendiente de tu aprobación'
                                : step.ok
                                  ? 'Hecho'
                                  : 'No aplicado'}
                            </p>
                            {step.needs_confirmation && pending && index === messages.length - 1 && (
                              <div className="mt-2 flex gap-2">
                                <Button type="button" size="xs" disabled={sending} onClick={() => void send(CONFIRM)}>
                                  Aprobar
                                </Button>
                                <Button type="button" size="xs" variant="secondary" disabled={sending} onClick={cancelProposal}>
                                  Rechazar
                                </Button>
                              </div>
                            )}
                            {place && !step.needs_confirmation && (
                              <button
                                type="button"
                                className="mt-1 text-[11px] font-medium text-primary-700 dark:text-primary-300"
                                onClick={() => reveal([step])}
                              >
                                Ver en la pantalla
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              </div>
            ))}
            {sending && <p className="text-xs text-stone-500">Revisando la operación…</p>}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-stone-200 p-3 dark:border-stone-700">
            {excel && <ExcelFollowUpCard excel={excel} onRouteNumber={(routeNumber) => setExcel({ ...excel, routeNumber })} onConfirm={() => void confirmExcel()} onDiscard={discardExcel} onOpen={() => excel.createdRouteId && navigate(`/rutas?ruta=${encodeURIComponent(excel.createdRouteId)}`)} />}
            {error && <p className="mb-2 text-xs text-red-700 dark:text-red-300">{error}</p>}
            {!pending && (
              <div className="mb-2 flex gap-1.5 overflow-x-auto">
                {ACTIONS.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    disabled={sending}
                    onClick={() => void send(action.message)}
                    className="shrink-0 rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-medium text-stone-700 disabled:opacity-50 dark:border-stone-600 dark:text-stone-200"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void send(draft);
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = '';
                  if (file) void uploadExcel(file);
                }}
              />
              <button
                type="button"
                aria-label="Subir ficha Excel"
                disabled={excel?.phase === 'mapeando' || excel?.phase === 'creando'}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-stone-300 px-2.5 text-stone-700 disabled:opacity-50 dark:border-stone-600 dark:text-stone-200"
              >
                <Paperclip size={16} />
              </button>
              <label className="sr-only" htmlFor="assistant-dock-message">Mensaje para el asistente</label>
              <input
                id="assistant-dock-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Qué quieres revisar o asignar"
                disabled={sending}
                className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-stone-600 dark:bg-stone-950 dark:text-stone-100"
              />
              <Button type="submit" size="sm" loading={sending} disabled={!draft.trim()}>
                Enviar
              </Button>
            </form>
          </div>
        </section>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Ocultar asistente' : 'Abrir asistente'}
        onClick={() => {
          setOpen((value) => {
            if (!value) setGlossTick((tick) => tick + 1);
            return !value;
          });
        }}
        className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-primary-800"
      >
        <MessageSquare size={16} />
        Asistente
      </button>
    </div>
  );
}

function ExcelFollowUpCard({
  excel,
  onRouteNumber,
  onConfirm,
  onDiscard,
  onOpen,
}: {
  excel: ExcelFollowUp;
  onRouteNumber: (value: string) => void;
  onConfirm: () => void;
  onDiscard: () => void;
  onOpen: () => void;
}) {
  const preview = excel.prepared?.preview;
  const rows = preview?.rows ?? [];
  const source = excel.prepared?.source;
  const steps = [
    { label: 'Archivo recibido', done: true, detail: excel.name },
    {
      label: 'Mapeo de columnas',
      done: excel.phase !== 'mapeando',
      detail:
        excel.phase === 'mapeando'
          ? 'El asistente está leyendo la ficha…'
          : source
            ? SOURCE_LABEL[source]
            : excel.error,
    },
    {
      label: 'Vista previa',
      done: excel.phase === 'listo' || excel.phase === 'creando' || excel.phase === 'creada',
      detail: preview ? `${rows.length} pedidos · ruta N° ${preview.route_number || '—'}` : null,
    },
  ];

  return (
    <div className="mb-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-700 dark:bg-stone-800">
      <p className="text-xs font-semibold text-stone-800 dark:text-stone-100">Ficha Excel</p>
      <ol className="mt-2 space-y-1.5">
        {steps.map((step) => (
          <li key={step.label} className="text-[11px] text-stone-600 dark:text-stone-300">
            <span className="font-medium text-stone-800 dark:text-stone-100">
              {step.done ? '✓' : '·'} {step.label}
            </span>
            {step.detail ? <span className="block pl-3">{step.detail}</span> : null}
          </li>
        ))}
      </ol>
      {excel.prepared?.warning && excel.phase === 'listo' && (
        <p className="mt-2 text-[11px] text-amber-800 dark:text-amber-200">{excel.prepared.warning}</p>
      )}
      {rows.length > 0 && excel.phase === 'listo' && (
        <ul className="mt-2 space-y-0.5 text-[11px] text-stone-600 dark:text-stone-300">
          {rows.slice(0, 3).map((row, index) => (
            <li key={`${row.client_name}-${index}`} className="truncate">
              {row.client_name || 'Sin destinatario'} · {row.entrega || 'sin dirección'}
            </li>
          ))}
          {rows.length > 3 ? <li>y {rows.length - 3} más</li> : null}
        </ul>
      )}
      {excel.error && <p className="mt-2 text-[11px] text-red-700 dark:text-red-300">{excel.error}</p>}
      {excel.phase === 'listo' && (
        <div className="mt-2 space-y-2">
          <label className="block text-[11px] text-stone-600 dark:text-stone-300">
            N° de ruta
            <input
              value={excel.routeNumber}
              onChange={(event) => onRouteNumber(event.target.value.replace(/\D/g, ''))}
              inputMode="numeric"
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900 dark:border-stone-600 dark:bg-stone-950 dark:text-stone-100"
            />
          </label>
          <div className="flex gap-2">
            <Button type="button" size="xs" disabled={rows.length === 0} onClick={onConfirm}>
              Confirmar ficha
            </Button>
            <Button type="button" size="xs" variant="secondary" onClick={onDiscard}>
              Desechar
            </Button>
          </div>
        </div>
      )}
      {excel.phase === 'creando' && <p className="mt-2 text-[11px] text-stone-500">Creando la ruta y los pedidos…</p>}
      {excel.phase === 'creada' && (
        <button type="button" className="mt-2 text-[11px] font-medium text-primary-700 dark:text-primary-300" onClick={onOpen}>
          Ruta creada{excel.ordersCreated != null ? ` · ${excel.ordersCreated} pedidos` : ''}. Ver ficha
        </button>
      )}
      {excel.phase === 'descartada' && (
        <p className="mt-2 text-[11px] text-stone-500">Ficha desechada. No se creó ninguna ruta.</p>
      )}
    </div>
  );
}
