# MAGO · Configuración · Tipos de evidencias y fotos

Prototipo funcional en **React + Vite + Tailwind CSS v4 + lucide-react** basado en el flujo de Figma **Backoffice · Agregar tipos de evidencias y fotos** (`pKnS40KhUBydtshCoXOLnp`, nodo `31350:40461`).

## Cómo correrlo

```bash
npm install
npm run dev      # abre http://localhost:5176
```

`npm run build` genera la versión de producción en `dist/`.

## Flujo recreado

1. **Estado inicial (`Configuración → Módulos → Formulario de entrega`)**: sección `Entrega` con **Fotos de entrega (`3/6`)** desactivado junto con `No entregado` e `Impuestos y tasas`.
2. **Despliegue de evidencias**: al activar el switch **Fotos de entrega**, aparecen el botón **+ Agregar** y los tipos base (`Domicilio`, `Paquete`, `Otros`).
3. **Modal Agregar fotos de entrega**:
   - Selector **Tipo de foto de entrega\*** (`Documento (DNI)`, `Remito`, `Sello de recepción`, `Comprobante de entrega`, `Guía / Etiqueta`, `Mercadería abierta`).
   - Switch **Foto obligatoria**.
   - Multiselect con búsqueda **Aplicar a** (`Todos los clientes`, `Shein`, `Amazon`, `Aliexpress`, `Walmart`).
4. **Configuración por tipo (`Configurar foto de entrega`)**: el botón de engranaje en cualquier fila (por ejemplo `Paquete`) abre el modal para definir si la foto es obligatoria (`· Requerido`) y, en tipos agregados, editar clientes o eliminarlos desde el ícono de papelera.
5. **Barra de cambios sin guardar**: el pie fijo contabiliza cada modificación pendiente y permite **Descartar** o **Guardar cambios**.
