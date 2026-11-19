import type { Tenant } from '../types';

/** Asistente de operación: opt-in por tenant (`assistant_enabled`). */
export function isAssistantEnabled(tenant?: Tenant | null): boolean {
  return tenant?.featureFlags?.['assistant_enabled'] === true;
}
