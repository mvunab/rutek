import { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Restaura la sesión y, si ya existe, envía al panel que corresponde al rol.
 * Devuelve la función de redirección para usarla tras un login exitoso.
 */
export function useRedirectWhenAuthenticated() {
  const navigate = useNavigate();
  const { isAuthenticated, restoreSession, sessionChecked } = useAuthStore();

  const goToPanel = useCallback(
    (isSuperAdmin: boolean) => {
      navigate(isSuperAdmin ? '/super-admin' : '/dashboard', { replace: true });
    },
    [navigate],
  );

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    if (!sessionChecked || !isAuthenticated) return;
    goToPanel(useAuthStore.getState().isSuperAdmin);
  }, [sessionChecked, isAuthenticated, goToPanel]);

  return goToPanel;
}
