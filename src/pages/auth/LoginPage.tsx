import { Map } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { LoginForm } from '../../components/auth/LoginForm';
import { useRedirectWhenAuthenticated } from '../../hooks/useRedirectWhenAuthenticated';

const PITCH_HIGHLIGHTS = [
  'Pedidos y rutas en una sola vista',
  'Seguimiento de entregas en tiempo real',
  'Coordinación simple de choferes y flota',
] as const;

export function LoginPage() {
  const { isAuthenticated, loading, sessionChecked } = useAuthStore();
  const goToPanel = useRedirectWhenAuthenticated();

  if (!sessionChecked || loading) {
    return (
      <div
        className="min-h-screen min-h-dvh flex items-center justify-center bg-white"
        role="status"
        aria-live="polite"
      >
        <span className="text-sm text-stone-500">Verificando sesión…</span>
      </div>
    );
  }

  if (isAuthenticated) return null;

  return (
    <div className="min-h-screen min-h-dvh bg-white flex">
      {/* Panel visual — solo escritorio */}
      <aside
        className="hidden lg:flex relative flex-1 max-w-[min(52%,560px)] min-w-[380px] flex-col overflow-hidden"
        aria-label="Presentación de Rutek"
      >
        <img
          src="/login-hero.png"
          alt=""
          className="absolute inset-0 size-full object-cover object-[center_55%]"
          fetchPriority="high"
          decoding="async"
        />
        {/* Tono oscuro arriba: legibilidad del pitch */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-transparent from-22% via-primary-900/95 via-48% to-primary-950 to-100%"
          aria-hidden
        />
        {/* Tono claro abajo: velo azul extendido hacia el centro */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary-500/46 from-0% via-primary-600/22 via-20% to-transparent to-72%"
          aria-hidden
        />

        <div className="relative z-10 flex flex-col flex-1 min-h-full">
          <header className="p-10 pb-0">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-primary-950/40 backdrop-blur-sm border border-white/15 px-3 py-1.5 shadow-lg">
              <div
                className="size-7 rounded-md flex items-center justify-center flex-shrink-0 bg-primary-700"
                aria-hidden
              >
                <Map size={14} className="text-white" strokeWidth={2} />
              </div>
              <span className="text-sm font-semibold tracking-tight text-white">Rutek</span>
            </div>
          </header>

          <div className="px-10 pt-8 pb-6 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-200/90 mb-3">
              Logística en movimiento
            </p>
            <h1 className="text-[2rem] xl:text-[2.35rem] font-bold leading-[1.12] tracking-tight text-balance text-white">
              Tu operación, con rumbo claro
            </h1>
            <p className="mt-3 text-base xl:text-lg leading-relaxed text-white/80 max-w-md text-pretty">
              Coordina pedidos, rutas y entregas sin perder visibilidad del día a día.
              Menos fricción en oficina, más control en terreno.
            </p>

            <ul className="mt-7 space-y-2.5 border-t border-white/15 pt-6" role="list">
              {PITCH_HIGHLIGHTS.map((text) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-white/90">
                  <span
                    className="size-1.5 rounded-full bg-primary-300 shrink-0"
                    aria-hidden
                  />
                  {text}
                </li>
              ))}
            </ul>

          </div>

          <div className="flex-1 min-h-[32%]" aria-hidden />

          <p className="px-10 pb-8 text-[11px] text-primary-950/55">
            Rutek © {new Date().getFullYear()} ·{' '}
            <a href="/privacidad" className="underline hover:text-primary-950/80">
              Política de privacidad
            </a>
          </p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white border-l border-stone-100">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="size-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-700 shadow-sm">
              <Map size={18} className="text-white" strokeWidth={2} aria-hidden />
            </div>
            <p className="text-lg font-semibold text-stone-900">Rutek</p>
          </div>

          <h2 className="text-2xl font-semibold text-stone-900 mb-1">
            Iniciar sesión
          </h2>
          <p className="text-sm text-stone-500 mb-8">
            Ingresa con tu cuenta para continuar
          </p>

          <div className="mb-6">
            <LoginForm onSuccess={goToPanel} />
          </div>
        </div>
      </div>
    </div>
  );
}
