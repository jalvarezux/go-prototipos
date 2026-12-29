import React from "react";
import {
  Banknote, Bell, Building2, ChartLine, ChevronRight, ChevronsLeft, CircleHelp, Download, Gauge,
  House, MapPin, Package, Route, ScanLine, Search, FileText, Truck, Undo2, Warehouse,
} from "lucide-react";

const NAV = [
  { section: "EMPRESA" },
  { label: "Empresa", Icon: Building2 },
  { label: "Control de eventos", Icon: ChartLine },
  { section: "OPERACIÓN" },
  { label: "Dashboard", Icon: Gauge },
  { label: "Depósito", Icon: Package, open: true },
  { label: "Inventario", Icon: Warehouse, sub: true },
  { label: "Manifiestos", Icon: FileText, sub: true },
  { label: "Control de carga", Icon: ScanLine, sub: true, active: true },
  { label: "Devoluciones", Icon: Undo2 },
  { label: "Rendición de cuentas", Icon: Banknote },
  { label: "Recolección", Icon: Truck },
  { label: "Normalización", Icon: MapPin },
  { label: "Planificación", Icon: Route },
];

export function Sidebar({ onGoList }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <div className="sidebar__brand"><Route size={18} color="var(--primary-main)" aria-hidden="true" /><span>Go!</span></div>
        <button className="icon-btn icon-btn--bare lbl" style={{ color: "var(--text-low)" }} aria-label="Contraer menú"><ChevronsLeft size={18} /></button>
      </div>
      <div className="sidebar__client"><span className="sidebar__client-logo" aria-hidden="true">P</span><span className="lbl">Proships</span></div>
      <nav aria-label="Principal">
        {NAV.map((n, i) =>
          n.section ? (
            <div key={i} className="sidebar__section lbl">{n.section}</div>
          ) : (
            <button key={i} title={n.label}
              className={`nav-item${n.sub ? " nav-item--sub" : ""}${n.active || n.open ? " nav-item--active" : ""}`}
              onClick={n.active ? onGoList : undefined}>
              <n.Icon size={18} aria-hidden="true" /><span className="lbl">{n.label}</span>
            </button>
          )
        )}
      </nav>
      <div className="sidebar__user">
        <div className="avatar" aria-hidden="true">JP</div>
        <div className="lbl"><div style={{ fontSize: 14, fontWeight: 500 }}>Juan Pérez</div><div className="muted">jperez@gmail.com</div></div>
      </div>
    </aside>
  );
}

export function Topbar({ screen, onGoList }) {
  const Sep = () => <ChevronRight size={14} aria-hidden="true" />;
  return (
    <header className="topbar pad">
      <nav className="crumbs" aria-label="Ruta de navegación">
        <House size={18} aria-hidden="true" />
        <Sep /><span className="hide-sm">Depósito</span><Sep />
        {screen === "list" ? (
          <span className="crumbs__current">Control de carga</span>
        ) : (
          <>
            <button onClick={onGoList}>Control de carga</button><Sep />
            <span className="crumbs__current">Reverificar lote</span>
          </>
        )}
      </nav>
      <div className="topbar__actions">
        <button className="icon-btn icon-btn--bare" aria-label="Buscar"><Search size={18} /></button>
        <button className="icon-btn icon-btn--bare" aria-label="Ayuda"><CircleHelp size={18} /></button>
        <button className="icon-btn icon-btn--bare" aria-label="Descargas"><Download size={18} /></button>
        <button className="icon-btn icon-btn--bare" aria-label="Notificaciones (nuevas)"><Bell size={18} /><span className="dot-badge" /></button>
      </div>
    </header>
  );
}
