import { useId, useState, type Ref } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../ui/Button';

interface LoginFormProps {
  onSuccess: (isSuperAdmin: boolean) => void;
  emailInputRef?: Ref<HTMLInputElement>;
  submitLabel?: string;
}

const INPUT_CLASS =
  'w-full bg-white border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:border-transparent shadow-sm';

export function LoginForm({ onSuccess, emailInputRef, submitLabel = 'Ingresar' }: LoginFormProps) {
  const { login, loading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const emailId = useId();
  const passwordId = useId();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = await login(email, password);
    if (!ok) {
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
      return;
    }
    onSuccess(useAuthStore.getState().isSuperAdmin);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={emailId} className="block text-sm font-medium text-stone-700 mb-1.5">
          Email
        </label>
        <input
          ref={emailInputRef}
          id={emailId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={INPUT_CLASS}
          placeholder="tu@correo.cl"
          required
        />
      </div>
      <div>
        <label htmlFor={passwordId} className="block text-sm font-medium text-stone-700 mb-1.5">
          Contraseña
        </label>
        <div className="relative">
          <input
            id={passwordId}
            type={showPassword ? 'text' : 'password'}
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${INPUT_CLASS} pr-10`}
            placeholder="••••••••"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
          >
            {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" aria-live="polite" className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs text-red-700">{error}</p>
        </div>
      )}

      <Button type="submit" fullWidth loading={loading} icon={<LogIn size={16} />} size="lg">
        {submitLabel}
      </Button>
    </form>
  );
}
