import React from "react";
import {
  Banknote,
  Bell,
  Building2,
  ChartLine,
  ChevronRight,
  ChevronsLeft,
  CircleHelp,
  Download,
  FileText,
  Gauge,
  House,
  MapPin,
  MessageSquare,
  Package,
  Route,
  ScanLine,
  Search,
  Truck,
  Undo2,
  Warehouse,
} from "lucide-react";

const NAV = [
  { section: "EMPRESA" },
  { label: "Empresa", Icon: Building2 },
  { label: "Control de eventos", Icon: ChartLine },
  { label: "Notificaciones WhatsApp", Icon: MessageSquare, active: true },
  { section: "OPERACIÓN" },
  { label: "Dashboard", Icon: Gauge },
  { label: "Depósito", Icon: Package },
  { label: "Inventario", Icon: Warehouse, sub: true },
  { label: "Manifiestos", Icon: FileText, sub: true },
  { label: "Control de carga", Icon: ScanLine, sub: true },
  { label: "Devoluciones", Icon: Undo2 },
  { label: "Rendición de cuentas", Icon: Banknote },
  { label: "Recolección", Icon: Truck },
  { label: "Normalización", Icon: MapPin },
  { label: "Planificación", Icon: Route },
];

export function Sidebar() {
  return (
    <aside
      className="hidden sm:flex flex-col shrink-0 sticky top-0 h-screen overflow-y-auto w-[76px] min-[1101px]:w-[228px] bg-[var(--surface-paper)] rounded-r-[var(--radius-outer-surface)] border-r border-[var(--surface-tertiary)] select-none"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex items-center justify-center min-[1101px]:justify-between px-0 min-[1101px]:px-5 pt-5 pb-2">
        <div className="flex items-center gap-1.5 font-extrabold italic text-[16px] text-[var(--text-high)]">
          <Route size={18} color="var(--primary-main)" aria-hidden="true" />
          <span className="hidden min-[1101px]:inline">Go!</span>
        </div>
        <button
          type="button"
          className="hidden min-[1101px]:inline-flex items-center justify-center w-8 h-8 rounded-[var(--radius-buttons)] text-[var(--text-low)] hover:bg-[var(--surface-secondary)] transition-colors"
          aria-label="Contraer menú"
        >
          <ChevronsLeft size={18} />
        </button>
      </div>

      <div className="flex items-center justify-center min-[1101px]:justify-start gap-2.5 px-0 min-[1101px]:px-7 pt-3 pb-5 font-semibold text-[14px] text-[var(--text-high)]">
        <span
          className="w-6 h-6 rounded-full bg-[var(--palette-light-gold-600)] text-[var(--text-high)] font-extrabold text-[13px] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          P
        </span>
        <span className="hidden min-[1101px]:inline truncate">Proships</span>
      </div>

      <nav aria-label="Principal" className="flex flex-col gap-1 px-3 min-[1101px]:px-5 flex-1 pb-4">
        {NAV.map((n, i) =>
          n.section ? (
            <div
              key={i}
              className="hidden min-[1101px]:block text-[11px] font-medium text-[var(--palette-light-neutral-500)] pt-4 pb-1 tracking-[0.02em]"
            >
              {n.section}
            </div>
          ) : (
            <button
              key={i}
              type="button"
              title={n.label}
              className={[
                "flex items-center justify-center min-[1101px]:justify-start gap-3 h-10 px-0 min-[1101px]:px-3 rounded-[var(--radius-lg)] text-[14px] transition-colors w-full text-left whitespace-nowrap overflow-hidden",
                n.sub ? "min-[1101px]:pl-9" : "",
                n.active
                  ? "bg-[var(--surface-secondary)] font-semibold text-[var(--text-high)]"
                  : "font-medium text-[var(--palette-light-neutral-700)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)]",
              ].join(" ")}
            >
              <n.Icon
                size={18}
                aria-hidden="true"
                className="shrink-0"
                color={n.active ? "var(--primary-main)" : "currentColor"}
              />
              <span className="hidden min-[1101px]:inline truncate">{n.label}</span>
            </button>
          )
        )}
      </nav>

      <div className="border-t border-[var(--surface-tertiary)] px-4 min-[1101px]:px-5 pt-4 pb-5 flex items-center justify-center min-[1101px]:justify-start gap-2.5">
        <div
          className="w-9 h-9 rounded-full bg-[var(--surface-tertiary)] text-[var(--palette-light-neutral-700)] font-semibold text-[13px] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          JP
        </div>
        <div className="hidden min-[1101px]:block min-w-0">
          <div className="text-[14px] font-medium text-[var(--text-high)] truncate">
            Juan Pérez
          </div>
          <div className="text-[12px] text-[var(--text-medium)] truncate">
            jperez@proships.com
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ selectedCountryName }) {
  return (
    <header className="min-h-[60px] border-b border-[var(--surface-tertiary)] bg-[var(--surface-secondary)] flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-14 flex-wrap">
      <nav className="flex items-center gap-2.5 text-[15px] text-[var(--text-medium)] flex-wrap" aria-label="Ruta de navegación">
        <House size={18} aria-hidden="true" />
        <ChevronRight size={14} aria-hidden="true" />
        <span className="hidden sm:inline">Empresa</span>
        <ChevronRight size={14} aria-hidden="true" className="hidden sm:inline" />
        <span className="text-[var(--text-high)] font-medium">
          Notificaciones de WhatsApp
        </span>
        <span className="hidden md:inline-flex items-center h-6 px-2.5 rounded-full bg-[var(--surface-paper)] border border-[var(--border-default)] text-[12px] font-medium text-[var(--text-medium)]">
          {selectedCountryName}
        </span>
      </nav>

      <div className="flex items-center gap-1.5 text-[var(--text-medium)]">
        <button
          type="button"
          className="w-9 h-9 inline-flex items-center justify-center rounded-[var(--radius-buttons)] hover:bg-[var(--surface-tertiary)] text-[var(--text-high)] transition-colors"
          aria-label="Buscar"
        >
          <Search size={18} />
        </button>
        <button
          type="button"
          className="w-9 h-9 inline-flex items-center justify-center rounded-[var(--radius-buttons)] hover:bg-[var(--surface-tertiary)] text-[var(--text-high)] transition-colors"
          aria-label="Ayuda"
        >
          <CircleHelp size={18} />
        </button>
        <button
          type="button"
          className="w-9 h-9 inline-flex items-center justify-center rounded-[var(--radius-buttons)] hover:bg-[var(--surface-tertiary)] text-[var(--text-high)] transition-colors"
          aria-label="Descargas"
        >
          <Download size={18} />
        </button>
        <button
          type="button"
          className="w-9 h-9 inline-flex items-center justify-center rounded-[var(--radius-buttons)] hover:bg-[var(--surface-tertiary)] text-[var(--text-high)] transition-colors relative"
          aria-label="Notificaciones"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[var(--notification-default)]" />
        </button>
      </div>
    </header>
  );
}
