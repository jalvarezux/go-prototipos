# Brief para el agente de Antigravity

Pegá este archivo como contexto inicial (o pedile al agente "Leé BRIEF.md y README.md antes de cambiar nada").

## Contexto

Producto: **Go!**, BackOffice / WMS de logística. Sección **Depósito › Control de carga › Reverificar lote**.
El operador audita una Orden/Ruta dentro de un lote para asegurarse de que el carro no tenga paquetes mezclados. Escanea cada paquete y el sistema le dice si es de esa ruta, de otra ruta o si no tiene ruta.

Stack: React 18 + Vite + lucide-react. Sin librería de UI. Estilos en `src/styles.css` usando **solo** las variables de `src/tokens-unificado.css` (generado desde Figma `vNMRfZsUCIMu4RgwmsyDRa`). Fuente: Public Sans.

## Reglas de diseño (respetar siempre)

- Fondo de página `--surface-secondary`, tarjetas blancas (`--surface-paper`) con radio `--radius-outer-surface` (16 px).
- Botón primario `--primary-main` (#568c13), hover `--primary-800`.
- Bordes `--border-default`, divisores `--surface-tertiary`.
- Contraste mínimo 4.5:1: el texto de los chips de estado usa un tono más oscuro que el token `*-text` (ej. `--palette-light-green-900`, `--palette-light-orange-800`).
- Íconos: solo lucide-react.

## Flujo y pantallas

### 1. Control de carga (listado)
- Título "Control de carga", botón de rango de fechas y "+ Nuevo lote".
- Buscador, botón de descarga y filtros: Prealertado, Prerruteo, En verificación, Finalizado.
- Tabla con columnas: **Lote, Estado, Paquetes, Manifiestos, Rutas, Última actualización, Acciones** (la columna Alias se quitó a propósito).
- 10 filas con los datos de `LOTES` en `data.js` (Vacío, 2× Prealertado, 3× Ruteado, 2× En verificación, 2× Finalizado).
- El botón **Reverificar** (ícono `ScanLine`, al lado de ⋮) abre el modal de órdenes.

### 2. Modal "Ordenes disponibles para reverificar"
- Lista las órdenes del lote: código, Ruta | Plan, tag de zona, cantidad de paquetes.
  - OD3-20240726_205 · Ruta 1 · Zona norte
  - OD3-20240726_206 · Ruta 14 · Zona sur
  - OD3-20240726_207 · Ruta 11 · Shein
- **Selección múltiple** con checkboxes y botón **"Seleccionar todas" / "Deseleccionar todas"**. Texto a la derecha: "N órdenes seleccionadas · se reverifican una tras otra".
- Las órdenes ya terminadas aparecen con chip "Reverificada" y no se pueden elegir.
- "Continuar" (deshabilitado sin selección) abre la primera orden; las demás quedan en cola.

### 3. Reverificación
- Fila de título: **"Reverificación"** a la izquierda y chip oscuro **"Lote 12345678910"** al final de la fila (derecha).
- **Tarjeta de la orden** (jerarquía de solo dos tamaños):
  - Ícono de ruta en recuadro verde claro.
  - Título 20 px semibold: "Ruta 1".
  - Línea 14 px gris: código de la orden con ícono de enlace externo · ícono de tag + zona.
  - Sin Manifiesto, sin Plan y sin botón "Cambiar ruta" (se quitaron a propósito).
- **4 KPI cards** dentro de la misma tarjeta, estilo Go! original: fondo blanco, borde gris, etiqueta 13 px + número 24 px a la izquierda, ícono en recuadro de 48 px con borde a la derecha. Sin subtítulos, sin barra de progreso, sin porcentaje.
  - Esperados (ícono `Clock`, con ayuda `?` junto a la etiqueta)
  - Reverificados (`CheckCheck`)
  - Faltantes (`PackageX`)
  - Sobrantes (`PackagePlus`). Única alerta: si es > 0, borde, número e ícono en rojo.
  - Responsive con container queries: 4 columnas → 2×2 → 1.
- **Escanear paquetes**: tarjeta blanca con borde punteado; input "Tracking number..." y botón **Ingresar siempre en la misma línea**. Enter o Ingresar dispara el escaneo.
- **Avance**: anillo con % y tabla (N de tracking + dirección, Reverificación, Estado original, Reverificado). Cada escaneo agrega una fila arriba.
- Footer fijo: **Salir** (vuelve al listado) y **Finalizar**.

### 4. Resultado del escaneo (pantalla completa)
Se cierra con clic o cualquier tecla, y el foco vuelve al input.
- **REVERIFICADO** (verde): código en caja + caja "Ruta / Máquina" con la ruta grande y la zona.
- **ERROR** (rojo): caja "Ruta incorrecta" + caja "Pertenece a Ruta 14 | OD3-20240726_206 | Zona sur" + el código.
- **SIN RUTA ASIGNADA** (naranja): código en caja.
Degradados con tokens green-800→900, red-700→800, orange-700→800. Textos escalan con `clamp()`.

### 5. Diálogo "Finalizar Ruta X"
- Resumen: Reverificados X / 52, Faltantes, Sobrantes (rojo si > 0).
- Aviso ámbar si hay faltantes o sobrantes ("Podés finalizarla igual…").
- Dos opciones:
  - **Reverificar otra ruta**: si hay órdenes en cola pasa directo a la siguiente ("Sigue con Ruta 14…"); si no, abre el modal con la siguiente pendiente. Deshabilitado si no quedan rutas.
  - **Finalizar todo el proceso**: vuelve a Control de carga y reinicia el estado del lote.
- "Seguir escaneando" cierra el diálogo.

## Reglas del escaneo simulado
Ver tabla en README. Un código repetido vuelve a mostrar el resultado pero no se suma dos veces.

## Responsive
- Márgenes laterales `clamp(16px, 4.5vw, 64px)`, contenido centrado hasta 1440 px.
- Sidebar: completa > 1100 px, solo íconos (76 px) entre 640 y 1100 px, oculta < 640 px.
- Tablas con scroll horizontal dentro de su tarjeta.

## Pendientes / próximos pasos sugeridos
- Conectar `handleScan` y el listado al backend real.
- Menú hamburguesa para la sidebar en mobile.
- Persistir el progreso por orden.
