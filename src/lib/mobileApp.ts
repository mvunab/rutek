/** Ruta pública del APK Android (archivo en `public/downloads/`). */
export const MOBILE_APP_DOWNLOAD_PATH = '/downloads/rutek-app.apk';

export const MOBILE_APP_DOWNLOAD_FILENAME = 'rutek-app.apk';

export const MOBILE_APP_VERSION = '1.3.4';

export const MOBILE_APP_DOWNLOAD_LABEL = `Descargar app Android v${MOBILE_APP_VERSION} (APK)`;

/** Notas breves de la versión actual de la app móvil, mostradas junto a la descarga. */
export const MOBILE_APP_RELEASE_NOTES: string[] = [
  'Subida de fotos más confiable: la foto se guarda de forma segura en el teléfono antes de subirla.',
  'Si algo falla, la app indica el motivo real (sin señal, sesión vencida, foto ilegible o rechazo del servidor).',
  'Al subir desde Evidencias, las fotos que ya subieron no se repiten si una falla.',
];
