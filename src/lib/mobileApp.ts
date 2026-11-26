/** Ruta pública del APK Android (archivo en `public/downloads/`). */
export const MOBILE_APP_DOWNLOAD_PATH = '/downloads/rutek-app.apk';

export const MOBILE_APP_DOWNLOAD_FILENAME = 'rutek-app.apk';

export const MOBILE_APP_VERSION = '1.3.3';

export const MOBILE_APP_DOWNLOAD_LABEL = `Descargar app Android v${MOBILE_APP_VERSION} (APK)`;

/** Notas breves de la versión actual de la app móvil, mostradas junto a la descarga. */
export const MOBILE_APP_RELEASE_NOTES: string[] = [
  'Las fotos de evidencia se reducen antes de subir: suben mucho más rápido con señal débil.',
  'Verás el avance de la subida («Subiendo foto 1 de 2…»).',
  'Nuevo «Entregar y subir fotos después»: registra la entrega sin esperar y las fotos se suben solas cuando haya señal.',
  'Rutas y pedidos cargan más rápido y consumen menos datos.',
];
