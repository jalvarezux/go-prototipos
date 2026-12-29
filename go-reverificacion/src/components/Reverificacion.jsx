import React, { useMemo, useState } from "react";
import { CheckCheck, CircleHelp, Clock, ExternalLink, FileText, Flag, Package, PackagePlus, PackageX, Route, Tag } from "lucide-react";
import { LOTE_ID } from "../data.js";

const STATUS = {
  ok:       { label: "Verificado",      bg: "var(--success-background)", fg: "var(--palette-light-green-900)" },
  expected: { label: "Esperado",        bg: "var(--surface-secondary)",  fg: "var(--text-medium)" },
  err:      { label: "Ruta incorrecta", bg: "var(--error-background)",   fg: "var(--error-text)" },
  none:     { label: "Sin ruta",        bg: "var(--warning-background)", fg: "var(--palette-light-orange-800)" },
};

function Kpi({ label, value, Icon, help, danger }) {
  return (
    <div className={`kpi${danger ? " kpi--danger" : ""}`}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <span className="kpi__label" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          {label}
          {help && <button className="kpi__help" data-tip={help} aria-label={help}><CircleHelp size={15} /></button>}
        </span>
        <span className="kpi__value">{value}</span>
      </div>
      <div className="kpi__side">
        <span className="kpi__icon"><Icon size={22} aria-hidden="true" /></span>
      </div>
    </div>
  );
}

function ProgressBarCell({ ok, expected }) {
  const pct = expected ? Math.round((ok / expected) * 100) : 0;
  return (
    <div className="progress-cell">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: pct > 0 ? `${Math.max(pct, 10)}%` : "6px" }} />
      </div>
      <span>{pct}%</span>
    </div>
  );
}

function groupOrders(orders, orderProgress, keyFn) {
  const map = new Map();
  orders.forEach((o) => {
    const { key, sub } = keyFn(o);
    const cur = map.get(key) || { key, sub, expected: 0, ok: 0 };
    cur.expected += o.expected;
    cur.ok += orderProgress[o.id] || 0;
    map.set(key, cur);
  });
  return Array.from(map.values()).map((g) => ({ ...g, missing: Math.max(0, g.expected - g.ok) }));
}

function TrackingCell({ row }) {
  const routeLine = row.route && row.orderCode && row.orderCode !== "-"
    ? `${row.route} • ${row.zone} • ${row.orderCode}`
    : null;
  const showRouteLine = routeLine && !row.sub?.includes(row.orderCode);
  return (
    <>
      <div style={{ fontSize: 16, fontWeight: 500 }}>{row.code}</div>
      <div style={{ fontSize: 14, color: "var(--text-medium)" }}>{row.sub}</div>
      {showRouteLine && (
        <div style={{ fontSize: 13, color: "var(--text-medium)", marginTop: 2 }}>{routeLine}</div>
      )}
    </>
  );
}

export default function Reverificacion({ mode, orders, orderProgress, rows, stats, onScan, onFinish, onExit }) {
  const [q, setQ] = useState("");
  const [view, setView] = useState("paquete"); // "manifiesto" | "agrupador" | "paquete"
  const submit = () => { if (q.trim()) { onScan(q); setQ(""); } };
  const dash = `${(stats.pct * 1.0053).toFixed(1)} 100.53`;
  const isAll = mode === "all" && orders.length > 1;
  const primary = orders[0];

  const manifestRows = useMemo(
    () => (isAll ? groupOrders(orders, orderProgress, (o) => ({ key: o.manifest, sub: o.manifestAt })) : []),
    [isAll, orders, orderProgress],
  );
  const agrupadorRows = useMemo(
    () => (isAll ? groupOrders(orders, orderProgress, (o) => ({ key: o.agrupador, sub: "" })) : []),
    [isAll, orders, orderProgress],
  );

  const kpiCards = (
    <>
      <Kpi label="Esperados" value={stats.expected} Icon={Clock}
        help={isAll ? undefined : "Paquetes asignados a esta orden en el manifiesto"} />
      <Kpi label="Reverificados" value={stats.ok} Icon={CheckCheck} />
      <Kpi label="Faltantes" value={stats.missing} Icon={PackageX} />
      <Kpi label="Sobrantes" value={stats.extra} Icon={PackagePlus} danger={stats.extra > 0} />
    </>
  );

  return (
    <>
      <main className="page pad">
        {/* Título + chip de lote al final de la fila */}
        <div className="page-head">
          <h1 className="page-title">Reverificación</h1>
          <span className="lote-chip"><Package size={15} aria-hidden="true" />Lote {LOTE_ID}</span>
        </div>

        {/* En modo "Todas las órdenes": solo los 4 KPIs sueltos; en modo individual: tarjeta de orden + KPIs */}
        {isAll ? (
          <section className="kpis-standalone" aria-label="Resumen de reverificación">
            {kpiCards}
          </section>
        ) : (
          <section className="card card--bordered order-card" aria-label="Orden en reverificación">
            <div className="order-head">
              <div className="order-icon"><Route size={22} aria-hidden="true" /></div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                <h2 className="order-title">{primary.route}</h2>
                <div className="order-meta">
                  <a href="#">{primary.code}<ExternalLink size={14} aria-label="Ver detalle de la orden" /></a>
                  <span className="sep-dot" aria-hidden="true" />
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Tag size={14} aria-hidden="true" />{primary.zone}</span>
                </div>
              </div>
            </div>
            <div className="kpis">{kpiCards}</div>
          </section>
        )}

        {/* Escaneo */}
        <section className="scan">
          <h2>Escanear paquetes</h2>
          <p>Escanee el código de barras o ingrese el tracking manualmente</p>
          <div className="scan__row">
            <label>
              <span className="sr-only">Tracking number</span>
              <input className="input" autoFocus autoComplete="off" value={q} placeholder="Tracking number..."
                onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
            </label>
            <button className="btn btn--primary" style={{ flex: "none" }} onClick={submit}>Ingresar</button>
          </div>
        </section>

        {/* Avance */}
        <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ position: "relative", width: 44, height: 44 }}>
                <svg viewBox="0 0 40 40" width="44" height="44" style={{ transform: "rotate(-90deg)" }} aria-hidden="true">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--surface-tertiary)" strokeWidth="3" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--primary-main)" strokeWidth="3" strokeLinecap="round" strokeDasharray={dash} />
                </svg>
                <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600 }}>{stats.pct}%</span>
              </div>
              <h2 style={{ margin: 0, fontSize: "var(--text-xl-size)", fontWeight: 500 }}>Avance</h2>
            </div>

            {isAll && (
              <div className="view-tabs" role="tablist" aria-label="Agrupación de la tabla de avance">
                <button type="button" role="tab" aria-selected={view === "manifiesto"}
                  className={`view-tab${view === "manifiesto" ? " view-tab--on" : ""}`}
                  onClick={() => setView("manifiesto")}>
                  <FileText size={15} aria-hidden="true" />Manifiesto
                </button>
                <button type="button" role="tab" aria-selected={view === "agrupador"}
                  className={`view-tab${view === "agrupador" ? " view-tab--on" : ""}`}
                  onClick={() => setView("agrupador")}>
                  <Tag size={15} aria-hidden="true" />Agrupador
                </button>
                <button type="button" role="tab" aria-selected={view === "paquete"}
                  className={`view-tab${view === "paquete" ? " view-tab--on" : ""}`}
                  onClick={() => setView("paquete")}>
                  <Package size={15} aria-hidden="true" />Paquete
                </button>
              </div>
            )}
          </div>

          <div className="table-scroll">
            {isAll && view === "manifiesto" ? (
              <table className="table table--no-hover" style={{ minWidth: 720 }}>
                <thead><tr>
                  <th scope="col" className="left" style={{ width: "40%" }}>Manifiesto</th>
                  <th scope="col" style={{ width: "14%" }}>Esperados</th>
                  <th scope="col" style={{ width: "14%" }}>Reverificados</th>
                  <th scope="col" style={{ width: "14%" }}>Faltantes</th>
                  <th scope="col" style={{ width: "18%" }}>Avance</th>
                </tr></thead>
                <tbody>
                  {manifestRows.map((m) => (
                    <tr key={m.key}>
                      <td className="left">
                        <div style={{ fontSize: 16, fontWeight: 500 }}>{m.key}</div>
                        <div style={{ fontSize: 13, color: "var(--text-medium)" }}>{m.sub}</div>
                      </td>
                      <td><span className="pill">{m.expected}</span></td>
                      <td><span className="chip" style={{ background: STATUS.ok.bg, color: STATUS.ok.fg }}>{m.ok}</span></td>
                      <td><span className="chip" style={{ background: STATUS.none.bg, color: STATUS.none.fg }}>{m.missing}</span></td>
                      <td><ProgressBarCell ok={m.ok} expected={m.expected} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : isAll && view === "agrupador" ? (
              <table className="table table--no-hover" style={{ minWidth: 720 }}>
                <thead><tr>
                  <th scope="col" className="left" style={{ width: "40%" }}>Agrupador</th>
                  <th scope="col" style={{ width: "14%" }}>Esperados</th>
                  <th scope="col" style={{ width: "14%" }}>Reverificados</th>
                  <th scope="col" style={{ width: "14%" }}>Faltantes</th>
                  <th scope="col" style={{ width: "18%" }}>Avance</th>
                </tr></thead>
                <tbody>
                  {agrupadorRows.map((g) => (
                    <tr key={g.key}>
                      <td className="left"><div style={{ fontSize: 16, fontWeight: 500 }}>{g.key}</div></td>
                      <td><span className="pill">{g.expected}</span></td>
                      <td><span className="chip" style={{ background: STATUS.ok.bg, color: STATUS.ok.fg }}>{g.ok}</span></td>
                      <td><span className="chip" style={{ background: STATUS.none.bg, color: STATUS.none.fg }}>{g.missing}</span></td>
                      <td><ProgressBarCell ok={g.ok} expected={g.expected} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : isAll ? (
              <table className="table table--no-hover" style={{ minWidth: 820 }}>
                <thead><tr>
                  <th scope="col" className="left" style={{ width: "42%" }}>N de tracking</th>
                  <th scope="col" style={{ width: "14%" }}>Agrupador</th>
                  <th scope="col" style={{ width: "14%" }}>Reverificación</th>
                  <th scope="col" style={{ width: "15%" }}>Estado original</th>
                  <th scope="col" style={{ width: "15%" }}>Reverificado</th>
                </tr></thead>
                <tbody>
                  {rows.map((r) => {
                    const s = STATUS[r.kind];
                    return (
                      <tr key={r.code}>
                        <td className="left"><TrackingCell row={r} /></td>
                        <td>
                          {r.agrupador && r.agrupador !== "-"
                            ? <span className="agrupador-pill">{r.agrupador}</span>
                            : <span className="muted">-</span>}
                        </td>
                        <td><span className="chip" style={{ background: s.bg, color: s.fg }}>{s.label}</span></td>
                        <td>{r.kind === "none"
                          ? <span className="chip" style={{ background: "var(--surface-secondary)", color: "var(--text-medium)" }}>Sin estado</span>
                          : <span className="chip" style={{ background: STATUS.ok.bg, color: STATUS.ok.fg }}>Verificado</span>}</td>
                        <td style={{ color: "var(--palette-light-neutral-700)", whiteSpace: "nowrap" }}>{r.at}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table className="table table--no-hover" style={{ minWidth: 760 }}>
                <thead><tr>
                  <th scope="col" className="left" style={{ width: "46%" }}>N de tracking</th>
                  <th scope="col" style={{ width: "18%" }}>Reverificación</th>
                  <th scope="col" style={{ width: "18%" }}>Estado original</th>
                  <th scope="col" style={{ width: "18%" }}>Reverificado</th>
                </tr></thead>
                <tbody>
                  {rows.map((r) => {
                    const s = STATUS[r.kind];
                    return (
                      <tr key={r.code}>
                        <td className="left"><TrackingCell row={r} /></td>
                        <td><span className="chip" style={{ background: s.bg, color: s.fg }}>{s.label}</span></td>
                        <td>{r.kind === "none"
                          ? <span className="chip" style={{ background: "var(--surface-secondary)", color: "var(--text-medium)" }}>Sin estado</span>
                          : <span className="chip" style={{ background: STATUS.ok.bg, color: STATUS.ok.fg }}>Verificado</span>}</td>
                        <td style={{ color: "var(--palette-light-neutral-700)", whiteSpace: "nowrap" }}>{r.at}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>

      <footer className="action-bar pad">
        <button className="btn btn--ghost" onClick={onExit}>Salir</button>
        <button className="btn btn--primary" onClick={onFinish}><Flag size={18} />Finalizar</button>
      </footer>
    </>
  );
}
