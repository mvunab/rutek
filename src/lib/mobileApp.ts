/** Ruta pública del APK Android (archivo en `public/downloads/`). */
export const MOBILE_APP_DOWNLOAD_PATH = '/downloads/rutek-app.apk';

export const MOBILE_APP_DOWNLOAD_FILENAME = 'rutek-app.apk';

export const MOBILE_APP_VERSION = '1.3.2';

export const MOBILE_APP_DOWNLOAD_LABEL = `Descargar app Android v${MOBILE_APP_VERSION} (APK)`;

/** Notas breves de la versión actual de la app móvil, mostradas junto a la descarga. */
export const MOBILE_APP_RELEASE_NOTES: string[] = [
  'Rutas y pedidos cargan más rápido: ves los datos al instante y se actualizan en segundo plano.',
  'Menos consumo de datos: solo se descargan tus pedidos abiertos, sin todo el historial.',
  'Nuevo botón «Volver» visible en el detalle de ruta y de pedido.',
  'Histórico más ágil: carga solo la semana o el mes que estás viendo.',
  'Mejor estabilidad ante señal débil y compatibilidad con las últimas versiones de Android e iOS.',
];
