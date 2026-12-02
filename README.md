# Sophia Frías — Portafolio web

Portafolio personal de Sophia Frías. Presenta proyectos de desarrollo web, información profesional y medios de contacto en una experiencia adaptable a escritorio y dispositivos móviles.

**Sitio publicado:** https://sophiaapina.github.io/  
**Repositorio:** https://github.com/Sophiaapina/Sophiaapina.github.io

## Tecnologías

- React 19
- TypeScript
- TanStack Start y TanStack Router
- Vite
- Tailwind CSS
- Content Collections
- GitHub Pages para alojamiento estático

## Requisitos

- Node.js 24 LTS (o una versión compatible indicada en `package.json`)
- pnpm

## Ejecutar localmente

1. Clona el repositorio y entra a la carpeta:

   ```bash
   git clone https://github.com/Sophiaapina/Sophiaapina.github.io.git
   cd Sophiaapina.github.io
   ```

2. Instala las dependencias:

   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

4. Abre http://localhost:3000.

## Compilar para producción

```bash
pnpm build
```

TanStack Start genera el sitio estático prerenderizado. GitHub Actions publica el contenido de `dist/client` en GitHub Pages cada vez que se actualiza la rama `main`.

## Publicación en GitHub Pages

Este repositorio está preparado como un **sitio de usuario de GitHub Pages**. Por eso, el nombre del repositorio debe ser exactamente `Sophiaapina.github.io` (GitHub no distingue mayúsculas y minúsculas en la URL). La dirección pública será:

https://sophiaapina.github.io/

Para activar la publicación:

1. Crea el repositorio público `Sophiaapina.github.io` en la cuenta `Sophiaapina`.
2. Sube a la rama `main` todos los archivos de este proyecto, incluido el directorio `.github/workflows`.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **GitHub Actions** como fuente.
5. Abre la pestaña **Actions** y espera a que termine el flujo **Deploy to GitHub Pages**.
6. Cuando el flujo termine correctamente, visita https://sophiaapina.github.io/.

No se necesita Netlify para compilar ni alojar esta versión. Las imágenes se sirven directamente desde `public/img`; no se utiliza el optimizador de imágenes de Netlify.

## Actualizar el contenido

### Agregar o editar un proyecto

1. Crea o modifica un archivo Markdown dentro de `content/projects/`.
2. Usa `content/projects/joyeria-aless-pina.md` como ejemplo.
3. Completa como mínimo `title`, `description` y `liveUrl`.
4. Puedes agregar `tags`, `order`, `github`, `image` e `imageAlt`.
5. Guarda las imágenes dentro de `public/img/` y referencia su ruta, por ejemplo `/img/mi-imagen.png`.

Un valor menor en `order` muestra el proyecto antes que los demás.

### Actualizar datos personales

Edita `src/lib/site.ts` para modificar el nombre, descripción, rol profesional, correo, teléfono y enlaces a redes.

### Cambiar estilos

Los estilos principales están en `src/styles.css`; los componentes de interfaz están en `src/components/` y `src/routes/`.

## Estructura principal

```text
.
├── .github/workflows/  # Publicación automática en GitHub Pages
├── content/projects/   # Proyectos descritos en Markdown
├── public/             # Imágenes, favicon y recursos públicos
├── src/
│   ├── components/     # Encabezado, pie y componentes
│   ├── lib/            # Datos del sitio y utilidades
│   ├── routes/         # Rutas y páginas
│   └── styles.css      # Estilos globales
├── package.json
├── pnpm-lock.yaml
└── vite.config.ts
```

## Licencia

Contenido y diseño © Sophia Frías. Consulta con la autora antes de reutilizar textos, imágenes o elementos visuales del portafolio.
