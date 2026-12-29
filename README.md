# go-prototipos

Repositorio de prototipos interactivos publicados automáticamente con **GitHub Pages**.

## Prototipos disponibles

- **Índice general**: https://jesus-ux-design.github.io/go-prototipos/
- **Configuración · Fotos de entrega**: https://jesus-ux-design.github.io/go-prototipos/go-configuracion-evidencias/
- **Control de manifiestos**: https://jesus-ux-design.github.io/go-prototipos/go-control-manifiestos/
- **Control de carga y Reverificación**: https://jesus-ux-design.github.io/go-prototipos/go-reverificacion/
- **Notificaciones WhatsApp por País**: https://jesus-ux-design.github.io/go-prototipos/go-whatsapp-notificaciones/

## Cómo agregar un nuevo prototipo

1. Crea una carpeta nueva en la raíz (por ejemplo `mi-nuevo-prototipo/`) con tu proyecto Vite (`base: "./"` en `vite.config.js`).
2. Agrega una tarjeta en `index.html` apuntando a `./mi-nuevo-prototipo/`.
3. Haz `git add . && git commit -m "Agrega nuevo prototipo" && git push`.
4. GitHub Actions compilará automáticamente cada carpeta con `package.json` y actualizará GitHub Pages.
