# Reglas del workspace · Prototipos MAGO / Go!

Cuando el usuario pida crear o actualizar un prototipo en este workspace, publícalo y compártelo siempre usando **GitHub Pages** en el repositorio `jesus-ux-design/go-prototipos` (no uses Vercel).

## Convenciones para cada prototipo

1. **Ubicación y configuración de Vite**:
   - Crea el prototipo en su propia carpeta en la raíz (por ejemplo `go-<nombre>/`).
   - Configura `base: "./"` en su `vite.config.js` para que funcione correctamente bajo la subruta `/go-prototipos/<carpeta>/` en GitHub Pages y en local con `npm run dev`.
   - Usa los tokens de `:design-system/tokens-unificado.css` (marca `mago` por defecto salvo que se indique otra).
2. **Índice y documentación**:
   - Agrega una tarjeta en `index.html` apuntando a `./<carpeta>/`.
   - Agrega el enlace del prototipo en `README.md`.
3. **Verificación y publicación en GitHub**:
   - Verifica el build localmente (`npm run build`).
   - Sube los cambios a la rama `main` de `https://github.com/jesus-ux-design/go-prototipos` (si `git push` no tiene credenciales locales configuradas, usa `gh` del plugin de GitHub).
   - El workflow `.github/workflows/deploy-pages.yml` compila automáticamente cada carpeta con `package.json` y despliega en GitHub Pages.
   - Comprueba que el workflow termine con `success` y entrega al usuario la URL pública:
     `https://jesus-ux-design.github.io/go-prototipos/<carpeta>/`
