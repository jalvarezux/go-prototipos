import React from "react";
import {
  Calendar, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Clock, Download, EllipsisVertical,
  FileText, Package, PackageX, Plus, Route, ScanLine, Search,
} from "lucide-react";
import { LOTES } from "../data.js";

// Texto de los chips un paso más oscuro que el token *-text para cumplir contraste 4.5:1
const ESTADOS = {
  vacio:        { label: "Vacío",           Icon: PackageX,    bg: "var(--surface-secondary)",        fg: "var(--text-medium)" },
  prealertado:  { label: "Prealertado",     Icon: Clock,       bg: "var(--warning-background)",       fg: "var(--palette-light-orange-800)" },
  ruteado:      { label: "Ruteado",         Icon: Route,       bg: "var(--info-background)",          fg: "var(--palette-light-blue-700)" },
  verificacion: { label: "En verificación", Icon: ScanLine,    bg: "var(--palette-light-purple-100)", fg: "var(--palette-light-purple-700)" },
  finalizado:   { label: "Finalizado",      Icon: CircleCheck, bg: "var(--success-background)",       fg: "var(--palette-light-green-900)" },
};

export default function ControlDeCarga({ onReverificar, onOpenReport }) {
  return (
    <main className="page pad">
      <div className="page-head">
        <h1 className="page-title">Control de carga</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn--secondary" style={{ fontWeight: 500 }}><Calendar size={18} />01/12/2024 - 07/12/2024</button>
          <button className="btn btn--primary" style={{ height: 40, fontSize: 15 }}><Plus size={18} />Nuevo lote</button>
        </div>
      </div>

      <section className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <label style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <span className="sr-only">Buscar lote</span>
              <Search size={18} style={{ position: "absolute", left: 12, color: "var(--palette-light-neutral-500)" }} aria-hidden="true" />
              <input className="input" placeholder="Buscar..." style={{ height: 36, width: 230, paddingLeft: 38, fontSize: 15 }} />
            </label>
            <button className="icon-btn" aria-label="Descargar listado"><Download size={18} /></button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Prealertado", "Prerruteo", "En verificación", "Finalizado"].map((f) => (
              <button key={f} className="tag" style={{ height: 36, padding: "0 12px" }}>{f}</button>
            ))}
          </div>
        </div>

        <div className="table-scroll">
          <table className="table" style={{ minWidth: 900 }}>
            <thead>
              <tr>
                <th scope="col" className="left" style={{ width: "19%" }}>Lote</th>
                <th scope="col" style={{ width: "15%" }}>Estado ↑</th>
                <th scope="col" style={{ width: "10%" }}>Paquetes</th>
                <th scope="col" style={{ width: "10%" }}>Manifiestos</th>
                <th scope="col" style={{ width: "9%" }}>Rutas</th>
                <th scope="col" style={{ width: "17%" }}>Última actualización</th>
                <th scope="col" style={{ width: "20%" }}><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {LOTES.map((l, i) => {
                const e = ESTADOS[l.estado];
                const isPrealertado = l.estado === "prealertado";
                return (
                  <tr key={i}
                    className={isPrealertado ? "row-clickable" : undefined}
                    onClick={isPrealertado && onOpenReport ? () => onOpenReport(i === 1 ? "all" : "order") : undefined}>
                    <td className="left"><div>{l.lote}</div><div className="muted">{l.fecha}</div></td>
                    <td><span className="chip" style={{ background: e.bg, color: e.fg }}><e.Icon size={15} aria-hidden="true" />{e.label}</span></td>
                    <td><span className="pill"><Package size={13} aria-hidden="true" />{l.paquetes}</span></td>
                    <td><span className="pill"><FileText size={13} aria-hidden="true" />{l.manifiestos}</span></td>
                    <td><span className="pill"><Route size={13} aria-hidden="true" />{l.rutas}</span></td>
                    <td style={{ fontSize: 13, color: "var(--text-medium)", whiteSpace: "nowrap" }}>{l.updated}</td>
                    <td onClick={(ev) => ev.stopPropagation()}>
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                        {l.actions.includes("doc") && <button className="icon-btn" data-tip="Ver manifiesto" aria-label="Ver manifiesto"><FileText size={18} /></button>}
                        {l.actions.includes("route") && <button className="icon-btn" data-tip="Rutear" aria-label="Rutear"><Route size={18} /></button>}
                        {l.actions.includes("scan") && <button className="icon-btn" data-tip="Reverificar" aria-label="Reverificar" onClick={onReverificar}><ScanLine size={18} /></button>}
                        <button className="icon-btn" aria-label="Más opciones"><EllipsisVertical size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14, color: "var(--text-medium)", flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>Mostrando <span className="tag" style={{ borderRadius: 6 }}>10 <ChevronDown size={14} aria-hidden="true" /></span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text-high)" }}>
            1-10 of 60
            <button className="icon-btn icon-btn--bare" style={{ width: 28, height: 28, color: "var(--text-low)" }} aria-label="Página anterior" disabled><ChevronLeft size={18} /></button>
            <button className="icon-btn icon-btn--bare" style={{ width: 28, height: 28 }} aria-label="Página siguiente"><ChevronRight size={18} /></button>
          </div>
        </div>
      </section>
    </main>
  );
}
