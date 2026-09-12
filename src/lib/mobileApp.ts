/** Ruta pública del APK Android (archivo en `public/downloads/`). */
export const MOBILE_APP_DOWNLOAD_PATH = '/downloads/rutek-app.apk';

export const MOBILE_APP_DOWNLOAD_FILENAME = 'rutek-app.apk';

export const MOBILE_APP_VERSION = '1.3.1';

export const MOBILE_APP_DOWNLOAD_LABEL = `Descargar app Android v${MOBILE_APP_VERSION} (APK)`;

/** Notas breves de la versión actual de la app móvil, mostradas junto a la descarga. */
export const MOBILE_APP_RELEASE_NOTES: string[] = [
  'Nuevo logo y marca Rutek en login, menú e ícono de la app.',
  'Rutas grandes más fluidas: las paradas se cargan de a poco.',
  'Subida de evidencias más estable ante cortes de señal (reintentos y progreso parcial).',
];
