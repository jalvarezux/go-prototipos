# Go! · Control de carga → Reverificación

Prototipo funcional en **React + Vite + lucide-react**, con los tokens de `src/tokens-unificado.css`.

## Cómo correrlo

```bash
npm install
npm run dev      # abre http://localhost:5173
```

`npm run build` genera la versión estática en `dist/`.

## Estructura

```
src/
  tokens-unificado.css   tokens del design system (Figma → CSS variables)
  styles.css             estilos de la pantalla, todos basados en los tokens
  data.js                datos de ejemplo + simulación del escaneo (resolveScan)
  App.jsx                estado y orquestación del flujo
  components/
    Shell.jsx            barra lateral + header con breadcrumb
    ControlDeCarga.jsx   listado de lotes
    Reverificacion.jsx   pantalla de reverificación (orden, KPIs, escaneo, avance)
    Dialogs.jsx          modal de órdenes, diálogo Finalizar, resultado a pantalla completa
```

## Códigos de prueba para el escaneo

| Código | Resultado |
|---|---|
| `111` | Reverificado |
| `000` | Error · Ruta incorrecta |
| `222` | Sin ruta asignada |
| empieza con `NM2` / `NM3` (estando en Ruta 1) | Ruta incorrecta |
| empieza con `MLAR` o contiene `SIN` | Sin ruta asignada |
| cualquier otro texto | Reverificado |

En producción esto lo decide el backend: reemplazar `resolveScan` en `data.js` / `handleScan` en `App.jsx`.

Ver `BRIEF.md` para todas las decisiones de diseño.
