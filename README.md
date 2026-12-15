# Zona Limpia

Sitio de Zona Limpia desarrollado con Next.js y publicado como archivos estáticos en Bluehost Choice Plus. El formulario de cotización envía los mensajes por Resend mediante `enviar-contacto.php`. El hosting ejecuta PHP con cURL y sirve el resto del sitio desde la carpeta pública.

## Desarrollo y compilación

Usa Node.js 20.9 o superior y pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

`pnpm dev` muestra la interfaz en `http://localhost:3000`. Ejecuta `pnpm build` por separado para generar `out/`. La exportación crea un `index.html` en cada ruta, incluye las imágenes y el PDF, y copia el endpoint PHP. La fuente Geist se carga desde los archivos incluidos en Next.js.

Para probar el formulario localmente, configura el INI privado junto a `out/` y ejecuta `php -S 127.0.0.1:8080 -t out` con PHP y cURL instalados. Abre `http://127.0.0.1:8080/contacto/`.

## Primera publicación en Bluehost

1. En **cPanel → Domains → Manage**, anota el **Document Root** actual del dominio. Si hay una web WordPress activa, conserva esa carpeta y respalda sus archivos y su base de datos antes del cambio.
2. Crea una carpeta nueva desde **File Manager → public_html → + Folder**, por ejemplo `public_html/zonalimpia-nuevo`. Comprime el **contenido** de `out/`, sube el ZIP a esa carpeta y usa **Extract**. Comprueba que `index.html`, `_next/`, `assets/`, `servicios/`, `contacto/` y `enviar-contacto.php` queden directamente dentro. Retira el ZIP de la carpeta pública una vez extraído.
3. Configura el formulario siguiendo la sección de abajo. Después vuelve a **Domains → Manage**, indica `public_html/zonalimpia-nuevo` en **New Document Root** y pulsa **Update**. Este paso cambia qué carpeta sirve el dominio. Conserva los registros DNS de correo.
4. Abre el dominio por HTTPS y verifica Inicio, Servicios, Contacto y la descarga del PDF. Envía una cotización de prueba, comprueba que llegue al buzón y verifica que **Responder** use la dirección del remitente. Si necesitas volver a la web anterior, restaura el **Document Root** anotado en el paso 1.

## Configurar el formulario en Bluehost

En **File Manager → Home**, crea `zona-limpia-contact.ini` en el directorio de la cuenta, al mismo nivel que `public_html` y fuera de toda raíz pública. Usa estos valores de ejemplo como plantilla y sustitúyelos únicamente en el archivo privado del servidor.

```ini
RESEND_API_KEY = "CLAVE_DE_ENVIO_DE_RESEND"
CONTACT_EMAIL = "cotizaciones@example.com"
```

La clave necesita permiso para enviar desde el dominio verificado en Resend que usa el remitente de `enviar-contacto.php`. Mantén el INI, los archivos `.env` y los respaldos de WordPress fuera del ZIP, de Git y de las carpetas públicas.

En el `enviar-contacto.php` desplegado, ajusta `$configPath` a la ubicación del INI. Para la estructura **Home → public_html → zonalimpia-nuevo**, usa esta línea en **File Manager → Edit**.

```php
$configPath = dirname(__DIR__, 2) . '/zona-limpia-contact.ini';
```

Si tu raíz web está directamente en `public_html`, basta con `dirname(__DIR__)`. En ambos casos el INI queda en **Home**.

## Publicar actualizaciones

Para cambios de contenido, como la dirección del pie de página, ejecuta `pnpm build` y prepara un ZIP con los archivos generados **sin incluir `enviar-contacto.php`**. Súbelo a la raíz web activa y extrae los archivos encima de la versión anterior. Así se conservan la ruta privada y la configuración del formulario de Bluehost. Verifica el cambio en el dominio público.

Si una actualización también modifica el PHP, revisa y conserva el valor de `$configPath` al reemplazar el endpoint y vuelve a probar el formulario.
