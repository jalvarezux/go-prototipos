# MAGO · Control de manifiestos

Prototipo funcional en **React + Vite + Tailwind CSS v4 + lucide-react** basado en el flujo de Figma **MAGO 360 · GO Manifiestos · Preingresar un manifiesto escaneando su código** (`pKnS40KhUBydtshCoXOLnp`), evolucionado a **listado unificado jerárquico** (Opción 1) sin separación por pestañas entre contenedores y macrocontenedores.

## Cómo correrlo

```bash
npm install
npm run dev      # abre http://localhost:5175
```

`npm run build` genera la versión de producción en `dist/`.

## Códigos de prueba para el escaneo

| Código | Qué simula |
|---|---|
| `MC2026121000002` (1ª vez) | Macrocontenedor esperado → **Confirmado con éxito** (confirma sus 4 contenedores y avanza `MFPR0590-20260331-2` al 50%) |
| `MC2026121000002` (2ª vez) | Macrocontenedor ya escaneado → **Ya confirmado** (alerta naranja) |
| `CTCAPS864520260400001` | Contenedor hijo dentro de `MC2026121000002` → deja el macro en estado **Parcial (1/4)** y lo auto-expande |
| `CTCAPS864520260400008` | Contenedor suelto previamente confirmado → **Ya confirmado** (alerta naranja) |
| `CTCAPS864520260400009` | Contenedor suelto esperado → **Confirmado con éxito** |
| Cualquier otro código | **No encontrado en manifiestos** |

## Comportamiento del listado unificado

- **Una sola tabla (sin pestañas ni dropdowns)**: muestra juntos los **Macrocontenedores** (`MACRO`) y los **Contenedores sueltos** (`SUELTO`).
- **Detalle en modal**: al hacer clic en cualquier macrocontenedor se abre el modal `Detalles de macro` con todos sus contenedores hijos, su estado y la posibilidad de escanearlos.
- **Búsqueda inteligente**: al buscar un tracking hijo (ej. `CTCAPS864520260400001`), filtra el macrocontenedor padre con la etiqueta `Incluye: CTCAPS864520260400001` y al abrir el modal lo resalta automáticamente.
