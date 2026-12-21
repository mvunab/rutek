import { LogIn, Map } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../../components/ui/Button';

const NAV_LINKS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#seguimiento', label: 'Seguimiento' },
] as const;

export function RutekBrand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="size-9 rounded-xl flex items-center justify-center shrink-0 bg-primary-700 shadow-sm"
        aria-hidden
      >
        <Map size={18} className="text-white" strokeWidth={2} />
      </span>
      <span
        className={clsx(
          'text-lg font-semibold tracking-tight',
          inverse ? 'text-white' : 'text-stone-900',
        )}
      >
        Rutek
      </span>
    </span>
  );
}

interface LandingHeaderProps {
  onLoginClick: () => void;
}

export function LandingHeader({ onLoginClick }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-canvas">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a
          href="#inicio"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          aria-label="Rutek, volver al inicio"
        >
          <RutekBrand />
        </a>

        <nav aria-label="Secciones" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium text-stone-600" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-surface-hover hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          size="sm"
          icon={<LogIn size={16} aria-hidden />}
          onClick={onLoginClick}
          className="ml-auto md:ml-0"
        >
          Ingresar
        </Button>
      </div>
    </header>
  );
}
