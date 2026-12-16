# Eric Reyes Milian — Portfolio Online

Portafolio profesional en React + TypeScript + Vite, optimizado para reclutadores: propuesta de valor clara arriba, proyectos con evidencia, logros verificables, stack técnico, trayectoria y CTA de contacto.

Estilo: fondo blanco con cuadrícula gris fina, ornamentos geométricos e iconos flotantes que reaccionan al mouse, con paleta desaturada amarillo/rojo/azul inspirada en ICPC.

## Datos integrados

- Perfil y repositorios públicos de [GitHub](https://github.com/EricReyesMilian).
- Rating y handle de [Codeforces](https://codeforces.com/profile/figurante) obtenidos desde la API pública (1258, Pupil).
- Finalista Caribe ICPC 2026.
- iPhone Universe: demo pública y capturas del producto (repositorio privado).
- Proyectos: Astarship, iPhone Universe, Attack on Maze, Pixel Wall-e, cp-algorithms-library, Modelo SIR y CF Stats.
- Contacto: Telegram `@ericreyes19` y `ericreyesmilian05@gmail.com`.

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Estructura

- `src/App.tsx`: secciones y componentes de la interfaz.
- `src/data/content.ts`: todo el contenido editable (perfil, proyectos, skills, hitos y repos).
- `src/styles.css`: sistema visual, responsive, accesibilidad y estilos de impresión.
- `public/images/`: avatar, capturas de iPhone Universe y capturas de Attack on Maze.
- `index.html`: SEO, Open Graph y datos estructurados schema.org.

## Personalización rápida

1. Edita `src/data/content.ts` para cambiar textos, proyectos o enlaces.
2. Reemplaza `public/images/eric-avatar.jpg` por una foto profesional si lo deseas.
3. Actualiza el canonical y las URLs de `index.html` al dominio final donde publiques.
4. El botón **Imprimir** genera una vista limpia útil para exportar el resumen a PDF.

## Despliegue

El build estático generado en `dist/` puede desplegarse en Vercel, Netlify, GitHub Pages o cualquier hosting estático.
