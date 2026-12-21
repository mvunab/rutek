import { useEffect, useRef } from 'react';
import { useForceLightTheme } from '../../hooks/useForceLightTheme';
import { useRedirectWhenAuthenticated } from '../../hooks/useRedirectWhenAuthenticated';
import { LandingHeader } from './LandingHeader';
import { LandingHero } from './LandingHero';
import { LandingDayFlow } from './LandingDayFlow';
import { LandingPillars } from './LandingPillars';
import { LandingTracking } from './LandingTracking';
import { LandingClosing, LandingFooter } from './LandingClosing';

const PAGE_TITLE = 'Rutek · Gestión de última milla';

export function LandingPage() {
  useForceLightTheme();
  const goToPanel = useRedirectWhenAuthenticated();
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleGoToLogin = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById('acceso')
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    emailInputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-screen bg-canvas text-stone-900">
      <a
        href="#acceso"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-700 focus:shadow-soft"
      >
        Ir al acceso
      </a>
      <LandingHeader onLoginClick={handleGoToLogin} />
      <main>
        <LandingHero emailInputRef={emailInputRef} onLoginSuccess={goToPanel} />
        <LandingDayFlow />
        <LandingPillars />
        <LandingTracking />
        <LandingClosing onLoginClick={handleGoToLogin} />
      </main>
      <LandingFooter />
    </div>
  );
}
