/** Ruta pública del APK Android (archivo en `public/downloads/`). */
export const MOBILE_APP_DOWNLOAD_PATH = '/downloads/rutek-app.apk';

export const MOBILE_APP_DOWNLOAD_FILENAME = 'rutek-app.apk';

export const MOBILE_APP_VERSION = '1.3.5';

export const MOBILE_APP_DOWNLOAD_LABEL = `Descargar app Android v${MOBILE_APP_VERSION} (APK)`;

/** Notas breves de la versión actual de la app móvil, mostradas junto a la descarga. */
export const MOBILE_APP_RELEASE_NOTES: string[] = [
  'Corrige el error al subir fotos de evidencia («Conexión inestable» aun con buena señal).',
  'Las fotos vuelven a subir directo desde la entrega, desde Evidencias y al rechazar un pedido.',
];
