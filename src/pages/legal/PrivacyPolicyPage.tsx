/**
 * Página pública de política de privacidad de Rutek (web + app móvil).
 * Requerida por Google Play para publicar la app en Play Console
 * (Política de privacidad de la ficha de la app).
 */
export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <header className="mb-8">
          <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-1">
            Rutek
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50">
            Política de privacidad
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-2">
            Última actualización: septiembre de 2026
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 [&_p]:mb-2 [&_ul]:mb-2 [&_h2]:mb-2 [&_a]:break-words">
          <section>
            <p>
              Esta política describe cómo Rutek («la app», «el servicio»)
              recopila, usa y protege la información de las personas que
              usan la aplicación móvil Rutek y la plataforma web asociada,
              utilizadas para gestionar rutas de reparto, pedidos y
              entregas dentro de una empresa (tenant) que contrata el
              servicio.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              1. Quién trata tus datos
            </h2>
            <p>
              Rutek es un software provisto a empresas de logística y
              transporte («clientes»). Cada empresa cliente es responsable
              de los datos de sus propios trabajadores (choferes, peonetas,
              operadores y administradores) y de sus clientes finales
              (destinatarios de los pedidos). Rutek actúa como proveedor
              tecnológico que almacena y procesa esta información en
              nombre de la empresa cliente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              2. Qué información recopilamos
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Datos de cuenta:</strong> nombre, correo
                electrónico, rol (chofer, peoneta, operador, administrador)
                y credenciales de acceso.
              </li>
              <li>
                <strong>Datos de pedidos y rutas:</strong> información del
                pedido (código, dirección de origen/destino, cliente,
                estado de entrega), asignación de chofer/peoneta/vehículo y
                observaciones registradas durante el reparto.
              </li>
              <li>
                <strong>Evidencia de entrega:</strong> fotografías tomadas
                con la cámara del dispositivo o elegidas desde la galería
                para respaldar la entrega o rechazo de un pedido, y datos
                de quien recibe (nombre y/o RUT), cuando se ingresan.
              </li>
              <li>
                <strong>Notificaciones push:</strong> un token de
                dispositivo (Expo/Firebase Cloud Messaging) para enviar
                avisos de asignación de pedidos. No se usa para
                publicidad.
              </li>
              <li>
                <strong>Datos técnicos básicos:</strong> registros de uso
                de la app con fines de soporte y solución de errores (por
                ejemplo, fecha/hora de las acciones realizadas sobre un
                pedido).
              </li>
            </ul>
            <p>
              La app <strong>no recopila tu ubicación en segundo plano</strong>{' '}
              ni rastrea la ubicación del dispositivo de forma continua.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              3. Permisos del dispositivo
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Cámara y galería:</strong> para adjuntar fotos como
                evidencia de entrega o rechazo de un pedido.
              </li>
              <li>
                <strong>Notificaciones:</strong> para avisar sobre nuevas
                asignaciones de pedidos.
              </li>
            </ul>
            <p>
              Estos permisos se solicitan solo cuando se necesitan y puedes
              rechazarlos; en ese caso, algunas funciones (como adjuntar
              evidencia fotográfica) no estarán disponibles.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              4. Cómo usamos la información
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Operar el servicio: asignar, seguir y cerrar entregas.</li>
              <li>
                Respaldar la entrega o rechazo de un pedido con evidencia
                fotográfica y datos de recepción.
              </li>
              <li>Enviar notificaciones de asignación de pedidos.</li>
              <li>
                Dar soporte técnico y corregir errores del servicio.
              </li>
              <li>
                Generar reportes operativos para la empresa cliente (por
                ejemplo, cumplimiento de entregas).
              </li>
            </ul>
            <p>
              No vendemos ni compartimos tus datos con terceros para fines
              publicitarios.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              5. Almacenamiento y seguridad
            </h2>
            <p>
              Los datos se almacenan en servidores administrados por Rutek
              para la empresa cliente, con acceso restringido mediante
              autenticación y control de roles. Las fotografías de
              evidencia se guardan de forma privada y solo son accesibles
              por usuarios autorizados de la misma empresa.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              6. Retención y eliminación
            </h2>
            <p>
              Los datos se conservan mientras la empresa cliente mantenga
              el servicio activo, o según lo requiera la operación
              (por ejemplo, respaldo de entregas para resolver reclamos).
              Puedes solicitar la eliminación de tu cuenta o de datos
              específicos escribiendo al contacto indicado más abajo; la
              empresa cliente para la que trabajas también puede
              gestionar esta solicitud directamente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              7. Tus derechos
            </h2>
            <p>
              Puedes solicitar acceso, corrección o eliminación de tus
              datos personales, sujeto a las obligaciones legales y
              operativas de la empresa cliente (por ejemplo, respaldo de
              entregas ya realizadas).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              8. Menores de edad
            </h2>
            <p>
              Rutek es una herramienta de uso laboral y no está dirigida a
              menores de edad.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              9. Cambios a esta política
            </h2>
            <p>
              Podemos actualizar esta política para reflejar cambios en la
              app o en la normativa aplicable. La fecha de la última
              actualización se indica al inicio de este documento.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              10. Contacto
            </h2>
            <p>
              Para consultas sobre esta política o el tratamiento de tus
              datos, escribe a{' '}
              <a
                href="mailto:soporte@rutek.mardev.cl"
                className="text-primary-600 dark:text-primary-400 underline"
              >
                soporte@rutek.mardev.cl
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
