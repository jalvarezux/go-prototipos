// Datos de ejemplo del prototipo. Reemplazar por la API real.

export const LOTE_ID = "12345678910";

export const ORDERS = {
  "205": { id: "205", code: "OD3-20240726_205", route: "Ruta 1",  zone: "Zona norte", plan: "08/01/2026 12:22", prefix: "NM1", expected: 52, manifest: "MFPR0590-20260331-1", manifestAt: "08/01/2026 12:22", agrupador: "Avellaneda" },
  "206": { id: "206", code: "OD3-20240726_206", route: "Ruta 14", zone: "Zona sur",   plan: "08/01/2026 12:22", prefix: "NM2", expected: 52, manifest: "MFPR0590-20260331-2", manifestAt: "08/01/2026 12:22", agrupador: "Centro" },
  "207": { id: "207", code: "OD3-20240726_207", route: "Ruta 11", zone: "Shein",      plan: "08/01/2026 12:22", prefix: "NM3", expected: 52, manifest: "MFPR0590-20260331-3", manifestAt: "08/01/2026 12:22", agrupador: "Recoleta" },
};

export const SEED_ROWS = {
  "205": [
    { code: "NM127589804BR", sub: "Ruta 1 • Zona norte • OD3-20240726_205", kind: "ok", at: "08/01/2026 12:22", orderId: "205", orderCode: "OD3-20240726_205", route: "Ruta 1", zone: "Zona norte", agrupador: "Avellaneda" },
    { code: "NM127589805BR", sub: "Ruta 1 • Zona norte • OD3-20240726_205", kind: "ok", at: "08/01/2026 12:19", orderId: "205", orderCode: "OD3-20240726_205", route: "Ruta 1", zone: "Zona norte", agrupador: "Avellaneda" },
    { code: "NM127589808BR", sub: "Ruta 1 • Zona norte • OD3-20240726_205", kind: "ok", at: "08/01/2026 12:15", orderId: "205", orderCode: "OD3-20240726_205", route: "Ruta 1", zone: "Zona norte", agrupador: "Avellaneda" },
    { code: "NM127589811BR", sub: "Ruta 1 • Zona norte • OD3-20240726_205", kind: "ok", at: "08/01/2026 12:11", orderId: "205", orderCode: "OD3-20240726_205", route: "Ruta 1", zone: "Zona norte", agrupador: "Avellaneda" },
    { code: "NM127589812BR", sub: "Ruta 1 • Zona norte • OD3-20240726_205", kind: "ok", at: "08/01/2026 12:08", orderId: "205", orderCode: "OD3-20240726_205", route: "Ruta 1", zone: "Zona norte", agrupador: "Avellaneda" },
  ],
  "206": [],
  "207": [],
};

// Histórico inicial de últimas reverificaciones por orden (ejemplo para vista "Por orden")
export const SEED_ORDER_HISTORY = [
  {
    id: "hist-205",
    orderId: "205",
    orderCode: "OD3-20240726_205",
    route: "Ruta 1",
    zone: "Zona norte",
    at: "08/01/2026 12:22",
    total: 52,
    scanned: 5,
    verificado: 5,
    sobrante: 0,
    fueraCobertura: 0,
    previo: 0,
    faltantes: 47,
    samples: {
      verificado: ["NM127589804BR", "NM127589805BR", "NM127589808BR", "NM127589811BR", "NM127589812BR"],
      sobrante: [],
      fueraCobertura: [],
      previo: [],
      faltantes: ["NM127589820BR", "NM127589821BR", "NM127589822BR"],
    },
  },
  {
    id: "hist-206",
    orderId: "206",
    orderCode: "OD3-20240726_206",
    route: "Ruta 14",
    zone: "Zona sur",
    at: "08/01/2026 11:40",
    total: 52,
    scanned: 20,
    verificado: 18,
    sobrante: 1,
    fueraCobertura: 0,
    previo: 1,
    faltantes: 34,
    samples: {
      verificado: ["NM214002101BR", "NM214002102BR", "NM214002103BR"],
      sobrante: ["MLAR00984122"],
      fueraCobertura: [],
      previo: ["NM214002199BR"],
      faltantes: ["NM214002150BR", "NM214002151BR"],
    },
  },
  {
    id: "hist-207",
    orderId: "207",
    orderCode: "OD3-20240726_207",
    route: "Ruta 11",
    zone: "Shein",
    at: "08/01/2026 10:15",
    total: 52,
    scanned: 52,
    verificado: 52,
    sobrante: 0,
    fueraCobertura: 0,
    previo: 0,
    faltantes: 0,
    samples: {
      verificado: ["NM390112001BR", "NM390112002BR", "NM390112003BR"],
      sobrante: [],
      fueraCobertura: [],
      previo: [],
      faltantes: [],
    },
  },
];

// Listado de Control de carga (datos exactos de la captura original)
export const LOTES = [
  { estado: "vacio",        paquetes: "0 / 52",  manifiestos: "-", rutas: "-",  actions: ["doc"] },
  { estado: "prealertado",  paquetes: "0 / 52",  manifiestos: "4", rutas: "-",  actions: ["route", "scan"] },
  { estado: "prealertado",  paquetes: "0 / 52",  manifiestos: "4", rutas: "-",  actions: ["route", "scan"] },
  { estado: "ruteado",      paquetes: "0 / 52",  manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "ruteado",      paquetes: "0 / 52",  manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "ruteado",      paquetes: "0 / 52",  manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "verificacion", paquetes: "12 / 52", manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "verificacion", paquetes: "12 / 52", manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "finalizado",   paquetes: "52 / 52", manifiestos: "4", rutas: "12", actions: ["scan"] },
  { estado: "finalizado",   paquetes: "52 / 52", manifiestos: "4", rutas: "-",  actions: ["scan"] },
].map((l) => ({ ...l, lote: LOTE_ID, fecha: "08/01/2026 12:22", updated: "08/01/2026 12:22" }));

export const nowStr = () => {
  const d = new Date(), p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

/**
 * Simulación del resultado de escaneo (en producción lo decide el backend).
 *  - "000" → Error · Ruta incorrecta (pertenece a otra orden del lote)
 *  - "111" → Reverificado (orden actual)
 *  - "222" → Sin ruta asignada
 *  - Prefijo de otra orden (NM1/NM2/NM3) → Ruta incorrecta
 *  - Empieza con "MLAR" o contiene "SIN" → Sin ruta asignada
 *  - Cualquier otro texto → Reverificado
 */
export function resolveScan(raw, activeIds) {
  const code = String(raw || "").trim().toUpperCase();
  const ids = Array.isArray(activeIds) ? activeIds : [activeIds];
  const cur = ORDERS[ids[0]];
  const outside = Object.values(ORDERS).find((o) => !ids.includes(o.id))
    || { id: "outside", code: "OD3-20240726_208", route: "Ruta 8", zone: "Zona oeste" };
  const fixed = { "000": outside, "111": cur, "222": null };
  const noRoute = code in fixed ? fixed[code] === null : code.startsWith("MLAR") || code.includes("SIN");
  const owner = noRoute ? null : code in fixed ? fixed[code] : Object.values(ORDERS).find((o) => code.startsWith(o.prefix)) || cur;

  if (owner && ids.includes(owner.id)) {
    return {
      code, kind: "ok", orderId: owner.id, route: owner.route, zone: owner.zone,
      row: { code, sub: `${owner.route} • ${owner.zone} • ${owner.code}`, kind: "ok", at: nowStr(), orderId: owner.id, orderCode: owner.code, route: owner.route, zone: owner.zone, agrupador: owner.agrupador },
    };
  }
  if (owner) {
    return {
      code, kind: "err", orderId: owner.id, route: owner.route, orderCode: owner.code, zone: owner.zone,
      row: { code, sub: `${owner.route} • ${owner.zone} • ${owner.code}`, kind: "err", at: nowStr(), orderId: owner.id, orderCode: owner.code, route: owner.route, zone: owner.zone, agrupador: "-" },
    };
  }
  return { code, kind: "none", row: { code, sub: "Sin ruta asignada · retirar del carro", kind: "none", at: nowStr(), orderCode: "-", route: "", zone: "Sin ruta", agrupador: "-" } };
}
