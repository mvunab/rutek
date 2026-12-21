import { LogIn, Mail } from 'lucide-react';
import { RutekBrand } from './LandingHeader';

const CONTACT_EMAIL = 'soporte@rutek.mardev.cl';

interface LandingClosingProps {
  onLoginClick: () => void;
}

export function LandingClosing({ onLoginClick }: LandingClosingProps) {
  return (
    <section className="bg-canvas pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-primary-950 px-6 py-12 text-white sm:px-12 sm:py-16">
            <div
              className="absolute -right-24 -top-24 size-80 rounded-full border-[40px] border-primary-800/40"
              aria-hidden
            />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Tu operación ya tiene rumbo. Entra y ordénala.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
                Si tu empresa ya usa Rutek, ingresa con tu cuenta. Si quieres sumarla, escríbenos y
                te mostramos el panel con tu propia operación.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onLoginClick}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-900 shadow-md transition-colors duration-200 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
                >
                  <LogIn size={18} aria-hidden />
                  Ingresar al panel
                </button>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Quiero%20sumar%20mi%20empresa%20a%20Rutek`}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-white/25 px-6 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
                >
                  <Mail size={18} aria-hidden />
                  Quiero sumar mi empresa
                </a>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}

export function LandingFooter() {
  return (
      <footer className="border-t border-stone-200 bg-canvas">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:px-6">
          <RutekBrand />
          <p className="sm:ml-4">Gestión de rutas y entregas de última milla.</p>
          <div className="flex gap-5 sm:ml-auto">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href="/privacidad"
              className="rounded hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Privacidad
            </a>
          </div>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-8 text-xs text-stone-400 sm:px-6">
          Rutek © {new Date().getFullYear()}
        </p>
      </footer>
  );
}
