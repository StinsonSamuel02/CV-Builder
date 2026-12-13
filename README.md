# CV Builder

Generador de currículums basado en `cv-builder-1.html`, reconstruido como una aplicación React con Vite y Bun. El espacio de trabajo combina un editor con una hoja de CV en directo para que los cambios se vean mientras se escriben.

## Funciones

- Editar información personal, perfil, experiencia, educación, habilidades e idiomas.
- Añadir y eliminar empleos y estudios.
- Ver el CV actualizado mientras se edita.
- Elegir entre cinco diseños y cambiar su color de acento.
- Guardar el borrador automáticamente en el almacenamiento local del navegador.
- Imprimir o guardar como PDF desde el diálogo de impresión del navegador.
- Cambiar entre editor y vista previa en pantallas pequeñas.
- Cargar datos de ejemplo o empezar con un CV vacío.
- Cambiar la interfaz y los títulos del CV entre español e inglés desde la barra superior. La preferencia se guarda en el navegador; los datos escritos por cada usuario se mantienen sin cambios.
- Usar un CV de muestra con perfil de diseño de producto, nombre Emily Carter y ubicación en Portland, Estados Unidos.
- El ejemplo cambia entre una versión en inglés y otra en español al cambiar el idioma.
- Diseño de hoja con texto seleccionable, secciones legibles y estilos de impresión.

Los datos del CV permanecen en el navegador del usuario. La aplicación no tiene servidor ni transmite información personal.

## Estructura

```text
.
├── index.html                 # Documento HTML de Vite y metadatos
├── cv-builder-1.html          # Referencia original
├── package.json               # Scripts y dependencias del proyecto
├── vite.config.js             # Plugins de React y Tailwind CSS
├── vercel.json                # Build, salida y rutas para Vercel
└── src/
    ├── App.jsx                # Estado de la aplicación y composición
    ├── main.jsx               # Punto de entrada de React
    ├── styles.css             # Tailwind y estilos del espacio de trabajo/CV
    ├── language.css           # Ajustes responsivos del selector de idioma
    ├── components/
    │   ├── DesignControls.jsx # Diseños y colores
    │   ├── Editor.jsx          # Formularios y colecciones editables
    │   ├── Field.jsx           # Campo de formulario reutilizable
    │   └── ResumePreview.jsx   # Render de la hoja de CV
    └── data/
        ├── i18n.js             # Textos en inglés y español
        └── templates.js       # Diseños y CV de ejemplo localizado
```

## Requisitos

- Bun y Node.js para desarrollo local.
- Una conexión de red durante la primera instalación de dependencias en el entorno donde se construye. Tailwind CSS se procesa con el plugin oficial de Vite.
- Cuenta y CLI de Vercel para publicar; GitHub CLI autenticada para crear el repositorio.

## Desarrollo

Las dependencias están declaradas en `package.json`. Para instalar las dependencias en una máquina de desarrollo y arrancar el servidor de Vite:

```bash
bun install
bun run dev
```

Crear y previsualizar una compilación local:

```bash
bun run build
bun run preview
```

En esta preparación no se instaló ningún paquete localmente. Por ese motivo no se generó `bun.lock` y el build local requiere que las dependencias se instalen primero. Vercel puede instalar las dependencias declaradas al ejecutar el build remoto.

## Despliegue en Vercel

`vercel.json` especifica `bun run build`, publica `dist` y redirige las rutas de la aplicación a `index.html`.

```bash
vercel --prod
```

La primera ejecución puede pedir autenticación y la selección de una cuenta o proyecto. `vercel --prod --yes` omite las preguntas interactivas cuando el proyecto ya está vinculado.

## GitHub

Crear un repositorio público desde esta carpeta con GitHub CLI:

```bash
gh repo create StinsonSamuel02/CV-Builder --public --source . --remote origin --push
```

El repositorio debe contener el código fuente; no se deben subir `node_modules`, `dist`, `.vercel` ni archivos de entorno, que están excluidos por `.gitignore`.

## Tecnologías

- React
- Vite
- Bun
- Tailwind CSS v4 mediante `@tailwindcss/vite`
- Vercel

## Impresión y privacidad

El botón de descarga abre la impresión del navegador; el usuario puede elegir “Guardar como PDF”. Los estilos `@media print` dejan solo la hoja y mantienen los colores del diseño. La información del CV se guarda bajo la clave `ubuzalwane-cv-draft-v2` en `localStorage`. “Clear everything” elimina el contenido visible del borrador al reemplazarlo por un formulario vacío.
