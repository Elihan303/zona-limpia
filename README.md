This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Publicar en Bluehost Choice Plus

1. Ejecuta `pnpm install --frozen-lockfile` y `pnpm build`. El resultado se genera en `out/`.
2. En cPanel, revisa **Domains → Document Root** para localizar la raíz de `zonalimpia.com.do`. Respalda la web actual y sube el **contenido** de `out/` a esa raíz. Si conservas un `.htaccess` de WordPress, revisa las reglas de reescritura y conserva la configuración de HTTPS y PHP.
3. Crea `zona-limpia-contact.ini` en el directorio padre de la raíz web, fuera de cualquier carpeta pública. Si la raíz es `/home/tu_usuario/public_html`, el archivo va en `/home/tu_usuario/zona-limpia-contact.ini`. Si el directorio padre también es público, ajusta `$configPath` en `public/enviar-contacto.php` a una ruta privada absoluta y recompila.

   ```ini
   RESEND_API_KEY = "re_TU_CLAVE"
   CONTACT_EMAIL = "ventas@zonalimpia.com.do"
   ```

   Usa una clave de Resend con permiso para enviar desde `contacto.zonalimpia.com.do`. PHP requiere la extensión cURL. Mantén el INI fuera de Git y del paquete público.
4. Comprueba Inicio, Servicios, Contacto y la descarga del PDF. Envía una cotización de prueba y verifica que llegue al buzón y que se pueda responder al remitente. Este despliegue no requiere cambiar los registros de correo.

Para probar el formulario localmente, guarda el INI junto a `out/`, ejecuta `php -S 127.0.0.1:8080 -t out` y abre `http://127.0.0.1:8080`. `pnpm dev` sirve para editar la interfaz y no ejecuta PHP.
