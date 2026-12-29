// Datos iniciales y lógica de escaneo del flujo Control de manifiestos (MAGO 360)

export const INITIAL_TIMESTAMP = "20/04/2026 16:03:54";
export const OPERATOR_NAME = "Admin Grupo";

export const INITIAL_MANIFESTS = [
  {
    id: "MFPR0590-20260331-2",
    shortCode: "MF-12345678802",
    prealertedAt: "28/12/2025 9:35",
  },
  {
    id: "MFPR0590-20260373-5",
    shortCode: "MF-12345678801",
    prealertedAt: "28/12/2025 9:35",
  },
];

export const INITIAL_MACROS = [
  {
    id: "MC2026121000002",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    status: "Esperado",
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "MC2026121000001",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    status: "Esperado",
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "MC2026121000029",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    status: "Esperado",
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "MC2026121000067",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    status: "Esperado",
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
];

export const INITIAL_CONTAINERS = [
  // Contenedor suelto ya confirmado inicialmente (escaneo -> "Ya confirmado")
  {
    id: "CTCAPS864520260400008",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: null,
    status: "Confirmado",
    packages: 22,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  // 2 contenedores sueltos (sin macrocontenedor) esperados
  {
    id: "CTCAPS864520260400009",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: null,
    status: "Esperado",
    packages: 22,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400010",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: null,
    status: "Esperado",
    packages: 22,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  // 4 contenedores dentro de MC2026121000002 (75 paquetes en total, MFPR0590-20260331-2)
  {
    id: "CTCAPS864520260400001",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000002",
    status: "Esperado",
    packages: 10,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400002",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000002",
    status: "Esperado",
    packages: 21,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400003",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000002",
    status: "Esperado",
    packages: 25,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400004",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000002",
    status: "Esperado",
    packages: 19,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  // 4 contenedores dentro de MC2026121000001 (MFPR0590-20260331-2 -> completa el otro 50%)
  {
    id: "CTCAPS864520260400005",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000001",
    status: "Esperado",
    packages: 22,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400006",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000001",
    status: "Esperado",
    packages: 18,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400007",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000001",
    status: "Esperado",
    packages: 16,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400011",
    manifestId: "MFPR0590-20260331-2",
    manifestShort: "MF-12345678802",
    macroId: "MC2026121000001",
    status: "Esperado",
    packages: 24,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  // Contenedores adicionales dentro de MC2026121000029 y MC2026121000067 (MFPR0590-20260373-5)
  {
    id: "CTCAPS864520260400012",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000029",
    status: "Esperado",
    packages: 15,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400013",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000029",
    status: "Esperado",
    packages: 20,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400014",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000029",
    status: "Esperado",
    packages: 17,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400015",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000067",
    status: "Esperado",
    packages: 14,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400016",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000067",
    status: "Esperado",
    packages: 22,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400017",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000067",
    status: "Esperado",
    packages: 19,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
  {
    id: "CTCAPS864520260400018",
    manifestId: "MFPR0590-20260373-5",
    manifestShort: "MF-12345678801",
    macroId: "MC2026121000067",
    status: "Esperado",
    packages: 12,
    controlledAt: "22/01/2026 15:20",
    justConfirmed: false,
  },
];

export function formatNowDateTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export function formatNowFullTimestamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}
