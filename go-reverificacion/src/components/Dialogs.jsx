import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Download, FileText, Flag, MapPinOff, Package, Route, SquareCheck, Tag, X } from "lucide-react";
import { LOTE_ID, ORDERS } from "../data.js";

/* ───────── Modal: órdenes disponibles (todo el lote o solo una orden) ───────── */
export function OrderSelectModal({ open, done, initial, onClose, onConfirm }) {
  const ids = Object.keys(ORDERS);
  const avail = ids.filter((id) => !done[id]);
  const [mode, setMode] = useState("single");
  const [singleId, setSingleId] = useState(initial[0] ?? avail[0] ?? "");

  useEffect(() => {
    if (!open) return;
    const first = initial.find((id) => !done[id]) ?? avail[0] ?? "";
    setMode(initial.length > 1 ? "all" : "single");
    setSingleId(first);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const totalAvailExpected = avail.reduce((sum, id) => sum + ORDERS[id].expected, 0);
  const picks = mode === "all" ? avail : (singleId && !done[singleId] ? [singleId] : []);

  const pickSingle = (id) => {
    if (done[id]) return;
    setMode("single");
    setSingleId(id);
  };

  return (
    <div className="backdrop">
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="orders-title">
        <div className="dialog__head" style={{ alignItems: "center" }}>
          <h2 id="orders-title">Ordenes disponibles para reverificar</h2>
          <button className="icon-btn icon-btn--bare" aria-label="Cerrar" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="orders" role="group" aria-label="Modo y órdenes a reverificar">
          <div className="rev-modes" role="radiogroup" aria-label="Alcance de la reverificación">
            <button type="button" role="radio" aria-checked={mode === "all"} disabled={!avail.length}
              className={`rev-mode${mode === "all" ? " rev-mode--on" : ""}`}
              onClick={() => setMode("all")}>
              <span className={`radio${mode === "all" ? " radio--on" : ""}`} />
              <span className="rev-mode__text">
                <strong>Todo el lote</strong>
                <span>Reverificar todo el lote completo ({totalAvailExpected} paquetes)</span>
              </span>
            </button>
            <button type="button" role="radio" aria-checked={mode === "single"} disabled={!avail.length}
              className={`rev-mode${mode === "single" ? " rev-mode--on" : ""}`}
              onClick={() => { setMode("single"); if (!singleId || done[singleId]) setSingleId(avail[0] ?? ""); }}>
              <span className={`radio${mode === "single" ? " radio--on" : ""}`} />
              <span className="rev-mode__text">
                <strong>Solo una orden</strong>
                <span>Elegí una ruta específica para reverificar</span>
              </span>
            </button>
          </div>
          {Object.values(ORDERS).map((o) => {
            const isDone = !!done[o.id];
            const isLockedAll = mode === "all";
            const on = !isDone && (isLockedAll || singleId === o.id);
            return (
              <button key={o.id} type="button" role={mode === "single" ? "radio" : "checkbox"}
                aria-checked={on} disabled={isDone || isLockedAll} onClick={() => pickSingle(o.id)}
                className={`order-opt${on ? " order-opt--on" : ""}${isLockedAll && !isDone ? " order-opt--locked" : ""}`}>
                {isLockedAll
                  ? <span className={`check${on ? " check--on" : ""}`}>{on && <Check size={16} strokeWidth={3} />}</span>
                  : <span className={`radio${on ? " radio--on" : ""}`} />}
                <span className="order-opt__card">
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{o.code}</span>
                    <span style={{ fontSize: 14, color: "var(--text-medium)" }}>{o.route} <span style={{ color: "var(--border-default)" }}>|</span> Plan {o.plan}</span>
                  </span>
                  <span className="tag" style={{ height: 26, fontSize: 13 }}><Tag size={14} aria-hidden="true" />{o.zone}</span>
                  {isDone && <span className="chip" style={{ height: 26, fontSize: 13, background: "var(--success-background)", color: "var(--palette-light-green-900)" }}>Reverificada</span>}
                  <span className="pill" style={{ marginLeft: "auto", height: 32, fontSize: 16, fontWeight: 500 }}><Package size={16} aria-hidden="true" />{o.expected}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="dialog__foot">
          <button className="btn btn--ghost" onClick={onClose}>Descartar</button>
          <button className="btn btn--primary" disabled={!picks.length} onClick={() => onConfirm({ mode, orderIds: picks })}>Continuar</button>
        </div>
      </div>
    </div>
  );
}

/* ───────── Diálogo: Finalizar ruta (selección con round-check + Continuar / Seguir editando) ───────── */
export function FinishDialog({ open, mode, orders, stats, pending, onNext, onFinishAll, onClose }) {
  const [action, setAction] = useState(pending.length ? "next" : "finish");
  useEffect(() => {
    if (open) setAction(pending.length ? "next" : "finish");
  }, [open, pending.length]);

  if (!open) return null;
  const isAll = mode === "all" && orders.length > 1;
  const title = isAll ? "Finalizar todo el lote" : `Finalizar ${orders[0].route}`;
  const subtitle = isAll
    ? orders.map((o) => `${o.route} (${o.zone})`).join(" · ")
    : `${orders[0].code} · ${orders[0].zone}`;
  const hint = pending.length
    ? `Quedan ${pending.length} ${pending.length === 1 ? "ruta pendiente" : "rutas pendientes"} en este lote: ${pending.map((o) => o.route).join(", ")}`
    : "No quedan rutas pendientes en este lote";

  return (
    <div className="backdrop">
      <div className="dialog dialog--sm" role="dialog" aria-modal="true" aria-labelledby="finish-title">
        <div className="dialog__head">
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <h2 id="finish-title">{title}</h2>
            <span style={{ fontSize: 14, color: "var(--text-medium)" }}>{subtitle}</span>
          </div>
          <button className="icon-btn icon-btn--bare" aria-label="Cerrar y seguir editando" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="finish-body">
          <div className="finish-stats">
            <div className="finish-stat finish-stat--ok"><span>Reverificados</span><strong>{stats.ok} <small style={{ fontSize: 14, fontWeight: 500 }}>/ {stats.expected}</small></strong></div>
            <div className="finish-stat finish-stat--warn"><span>Faltantes</span><strong>{stats.missing}</strong></div>
            <div className={`finish-stat${stats.extra > 0 ? " finish-stat--danger" : ""}`}><span>Sobrantes</span><strong>{stats.extra}</strong></div>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>¿Qué querés hacer ahora?</div>
          <div role="radiogroup" aria-label="Acción al finalizar" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <button type="button" role="radio" aria-checked={action === "next"}
              className={`choice${action === "next" ? " choice--primary" : ""}`}
              disabled={!pending.length} onClick={() => setAction("next")}>
              <span className="choice__icon"><Route size={20} /></span>
              <span className="choice__text"><strong>Reverificar otra ruta</strong><span>{hint}</span></span>
              <span className={`round-check${action === "next" ? " round-check--on" : ""}`}>
                {action === "next" && <Check size={14} strokeWidth={3} aria-hidden="true" />}
              </span>
            </button>
            <button type="button" role="radio" aria-checked={action === "finish"}
              className={`choice${action === "finish" ? " choice--primary" : ""}`}
              onClick={() => setAction("finish")}>
              <span className="choice__icon"><Flag size={20} /></span>
              <span className="choice__text"><strong>Finalizar todo el proceso</strong><span>Cierra la reverificación del lote {LOTE_ID} y vuelve a Control de carga</span></span>
              <span className={`round-check${action === "finish" ? " round-check--on" : ""}`}>
                {action === "finish" && <Check size={14} strokeWidth={3} aria-hidden="true" />}
              </span>
            </button>
          </div>
        </div>
        <div className="dialog__foot" style={{ paddingTop: 12, paddingBottom: 12 }}>
          <button className="btn btn--ghost" onClick={onClose}>Seguir editando</button>
          <button className="btn btn--primary" onClick={() => (action === "next" && pending.length ? onNext() : onFinishAll())}>Continuar</button>
        </div>
      </div>
    </div>
  );
}

/* ───────── Resultado de escaneo a pantalla completa (clic o cualquier tecla cierra) ───────── */
const RESULT = {
  ok:   { Icon: SquareCheck, title: "REVERIFICADO" },
  err:  { Icon: X,           title: "Ruta incorrecta" },
  none: { Icon: MapPinOff,   title: "SIN RUTA ASIGNADA" },
};

export function ScanResultOverlay({ result, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (result) ref.current?.focus(); }, [result]);
  if (!result) return null;
  const v = RESULT[result.kind];
  return (
    <div ref={ref} tabIndex={0} role="alertdialog" aria-label={v.title} className={`result result--${result.kind}`}
      onClick={onClose} onKeyDown={(e) => { e.preventDefault(); onClose(); }}>
      <div className="result__icon"><v.Icon size={60} aria-hidden="true" /></div>
      <div className="result__title">{v.title}</div>
      <div className="result__box result__code">{result.code}</div>
      {result.kind === "err" && (
        <div className="result__box result__route">
          <span style={{ fontSize: 14 }}>Pertenece a</span>
          <strong>{result.route}</strong>
          <span style={{ fontSize: 15, display: "inline-flex", alignItems: "center", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <span>{result.orderCode}</span>
            <span aria-hidden="true" style={{ width: 1, height: 16, background: "#ffffff99" }} />
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Tag size={15} aria-hidden="true" />{result.zone}</span>
          </span>
        </div>
      )}
      {result.kind === "ok" && (
        <div className="result__box result__route">
          <span style={{ fontSize: 14 }}>Ruta / Máquina</span>
          <strong>{result.route}</strong>
          <span style={{ fontSize: 15, display: "inline-flex", alignItems: "center", gap: 6 }}><Tag size={15} aria-hidden="true" />{result.zone}</span>
        </div>
      )}
      <div className="result__hint">Presiona cualquier tecla o toca para continuar</div>
    </div>
  );
}

/* ───────── Modal: Reporte de lote prealertado (Todo el lote vs Por orden + Listado de paquetes) ───────── */
const STAT_CARDS = [
  { key: "verificado",     label: "Verificado",         filterLabel: "Verificados",        badgeLabel: "Verificado",         bg: "var(--success-background)",        fg: "var(--palette-light-green-900)",  desc: "Paquete en prealerta y preruteo" },
  { key: "sobrante",       label: "Sobrante",           filterLabel: "Sobrantes",          badgeLabel: "Sobrante",           bg: "var(--error-background)",          fg: "var(--palette-light-red-800)",    desc: "Paquete no está en prealerta ni preruteo" },
  { key: "fueraCobertura", label: "Fuera de cobertura", filterLabel: "Fuera de cobertura", badgeLabel: "Fuera de cobertura", bg: "var(--palette-light-purple-100)",  fg: "var(--palette-light-purple-700)", desc: "Paquete en prealerta pero no en preruteo" },
  { key: "previo",         label: "Previo",             filterLabel: "Previo",             badgeLabel: "Previo",             bg: "var(--info-background)",           fg: "var(--palette-light-blue-700)",   desc: "Paquete en preruteo pero no en prealerta" },
  { key: "faltantes",      label: "Faltantes",          filterLabel: "Faltante",           badgeLabel: "Faltante",           bg: "var(--warning-background)",        fg: "var(--palette-light-orange-800)", desc: "Paquetes prealertados que aún no han sido escaneados" },
];

function buildPackageList(data, key, activeOrder) {
  const count = data[key] ?? 0;
  if (!count) return [];
  const seeds = data.samples?.[key] || [];
  const at = activeOrder?.at || "08/01/2026 12:22";
  const prefix = activeOrder?.orderId === "206" ? "NM2" : activeOrder?.orderId === "207" ? "NM3" : "NM1";
  const list = [];
  for (let i = 0; i < count; i++) {
    const fallbackCode = key === "sobrante" ? `MLAR00984${String(120 + i).padStart(3, "0")}` : `${prefix}27589${String(804 + i).padStart(3, "0")}BR`;
    list.push({ code: seeds[i] || fallbackCode, at });
  }
  return list;
}

export function ReportModal({ open, initialScope = "all", batchReport, orderHistory, onClose }) {
  const scope = initialScope;
  const [selectedId, setSelectedId] = useState(orderHistory[0]?.id ?? "");
  const [drillKey, setDrillKey] = useState(null);
  const [page, setPage] = useState(0);
  const [exported, setExported] = useState(false);
  const [scrollNav, setScrollNav] = useState({ prev: false, next: false });
  const chipsRef = useRef(null);

  const syncScrollNav = () => {
    const el = chipsRef.current;
    if (!el) return;
    setScrollNav({
      prev: el.scrollLeft > 2,
      next: el.scrollLeft + el.clientWidth < el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    if (!open) return;
    setSelectedId(orderHistory[0]?.id ?? "");
    setDrillKey(null);
    setPage(0);
    setExported(false);
    requestAnimationFrame(syncScrollNav);
  }, [open, initialScope, orderHistory]);

  useEffect(() => {
    if (open && scope === "order" && !drillKey) {
      requestAnimationFrame(syncScrollNav);
    }
  }, [open, scope, drillKey, orderHistory]);

  if (!open) return null;

  const activeOrder = orderHistory.find((h) => h.id === selectedId) || orderHistory[0] || null;
  const data = scope === "order" && activeOrder ? activeOrder : batchReport;
  const drillMeta = STAT_CARDS.find((c) => c.key === drillKey);
  const pkgRows = drillKey ? buildPackageList(data, drillKey, scope === "order" ? activeOrder : null) : [];
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(pkgRows.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const pageSlice = pkgRows.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const rangeStart = pkgRows.length ? safePage * pageSize + 1 : 0;
  const rangeEnd = Math.min((safePage + 1) * pageSize, pkgRows.length);

  const openCategory = (key) => {
    setDrillKey(key);
    setPage(0);
  };

  const handleExport = () => {
    const scopeName = scope === "order" && activeOrder ? activeOrder.orderCode : `lote-${LOTE_ID}`;
    const csvRows = [
      ["Lote", LOTE_ID],
      ["Alcance", scope === "order" && activeOrder ? `${activeOrder.orderCode} (${activeOrder.route})` : "Todo el lote"],
      ["Total de paquetes", data.total],
      ["Paquetes escaneados", data.scanned],
      ...STAT_CARDS.map((c) => [c.label, data[c.key] ?? 0]),
    ];
    const csv = csvRows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporte-${scopeName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  if (drillMeta) {
    return (
      <div className="backdrop" onClick={onClose}>
        <div className="dialog report-dialog" role="dialog" aria-modal="true" aria-labelledby="pkg-list-title" onClick={(e) => e.stopPropagation()}>
          <div className="report-head" style={{ paddingBottom: 12 }}>
            <div className="report-head__left" style={{ gap: 10 }}>
              <button type="button" className="icon-btn icon-btn--bare" aria-label="Volver al reporte" onClick={() => setDrillKey(null)}>
                <ChevronLeft size={20} />
              </button>
              <div>
                <div className="report-kicker">
                  Reporte{scope === "order" && activeOrder ? ` · ${activeOrder.orderCode}` : ""}
                </div>
                <div className="report-title-row">
                  <h2 id="pkg-list-title">Listado de paquetes</h2>
                </div>
              </div>
            </div>
            <button className="icon-btn icon-btn--bare" aria-label="Cerrar" onClick={onClose}><X size={18} /></button>
          </div>

          <div className="report-body" style={{ paddingTop: 4, gap: 14 }}>
            <div className="report-filter-bar" role="tablist" aria-label="Filtrar paquetes por estado">
              {STAT_CARDS.map((c) => {
                const isOn = c.key === drillKey;
                return (
                  <button key={c.key} type="button" role="tab" aria-selected={isOn}
                    className={`filter-pill${isOn ? " filter-pill--on" : ""}`}
                    onClick={() => openCategory(c.key)}>
                    {isOn && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
                    {c.filterLabel}
                  </button>
                );
              })}
            </div>

            <div className="table-scroll">
              <table className="table table--no-hover">
                <thead>
                  <tr>
                    <th scope="col" className="left">N de tracking</th>
                    <th scope="col">Estado</th>
                    <th scope="col" style={{ textAlign: "right" }}>Fecha de escaneo</th>
                  </tr>
                </thead>
                <tbody>
                  {pageSlice.length === 0 ? (
                    <tr>
                      <td colSpan={3} style={{ padding: "28px 16px", color: "var(--text-medium)" }}>
                        No hay paquetes en estado {drillMeta.badgeLabel}.
                      </td>
                    </tr>
                  ) : pageSlice.map((item) => (
                    <tr key={item.code}>
                      <td className="left" style={{ fontWeight: 500, color: "var(--text-high)" }}>{item.code}</td>
                      <td>
                        <span className="chip" style={{ height: 24, fontSize: 13, background: drillMeta.bg, color: drillMeta.fg }}>
                          {drillMeta.badgeLabel}
                        </span>
                      </td>
                      <td style={{ textAlign: "right", color: "var(--text-medium)", whiteSpace: "nowrap" }}>{item.at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="report-pagination">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                Mostrando <span className="tag" style={{ borderRadius: 6, height: 28 }}>10 <ChevronDown size={14} aria-hidden="true" /></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-high)" }}>
                <span>{rangeStart}-{rangeEnd} of {pkgRows.length}</span>
                <button type="button" className="icon-btn icon-btn--bare" style={{ width: 28, height: 28, color: safePage === 0 ? "var(--text-low)" : "var(--text-high)" }}
                  aria-label="Página anterior" disabled={safePage === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
                  <ChevronLeft size={16} />
                </button>
                <button type="button" className="icon-btn icon-btn--bare" style={{ width: 28, height: 28, color: safePage >= totalPages - 1 ? "var(--text-low)" : "var(--text-high)" }}
                  aria-label="Página siguiente" disabled={safePage >= totalPages - 1} onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="dialog report-dialog" role="dialog" aria-modal="true" aria-labelledby="report-title" onClick={(e) => e.stopPropagation()}>
        <div className="report-head">
          <div className="report-head__left">
            <span className="report-icon"><FileText size={20} aria-hidden="true" /></span>
            <div>
              <div className="report-kicker">Reporte</div>
              <div className="report-title-row">
                <h2 id="report-title">{LOTE_ID}</h2>
                <span className="chip" style={{ height: 24, fontSize: 13, background: "var(--warning-background)", color: "var(--palette-light-orange-800)" }}>
                  <Clock size={13} aria-hidden="true" />Prealertado
                </span>
              </div>
            </div>
          </div>
          <button className="icon-btn icon-btn--bare" aria-label="Cerrar" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="report-body">
          {scope === "order" && orderHistory.length > 0 && (
            <>
              <div className="rev-history">
                <div className="rev-history__head">
                  <span className="rev-history__title"><Clock size={14} aria-hidden="true" />Últimas reverificaciones por orden</span>
                  <div className="rev-history__nav">
                    <button type="button" className="rev-nav-btn" aria-label="Órdenes anteriores" disabled={!scrollNav.prev}
                      onClick={() => chipsRef.current?.scrollBy({ left: -220, behavior: "smooth" })}>
                      <ChevronLeft size={15} aria-hidden="true" />
                    </button>
                    <button type="button" className="rev-nav-btn" aria-label="Siguientes órdenes" disabled={!scrollNav.next}
                      onClick={() => chipsRef.current?.scrollBy({ left: 220, behavior: "smooth" })}>
                      <ChevronRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div ref={chipsRef} onScroll={syncScrollNav} className="rev-history__chips" role="listbox" aria-label="Histórico de reverificaciones por orden">
                  {orderHistory.map((h) => {
                    const isOn = activeOrder && h.id === activeOrder.id;
                    return (
                      <button key={h.id} type="button" role="option" aria-selected={isOn}
                        className={`rev-chip${isOn ? " rev-chip--on" : ""}`}
                        onClick={(ev) => { setSelectedId(h.id); setDrillKey(null); ev.currentTarget.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" }); }}>
                        <span className="rev-chip__top">
                          <span className="rev-chip__code">{h.orderCode}</span>
                          <span className="rev-chip__count">{h.verificado}/{h.total}</span>
                        </span>
                        <span className="rev-chip__meta">{h.route}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeOrder && (
                <div className="report-order-bar">
                  <span style={{ fontSize: 12 }}>Reverificado: {activeOrder.at}</span>
                </div>
              )}
            </>
          )}

          <div className="report-summary">
            <div className="report-card">
              <span className="report-card__label">Total de paquetes</span>
              <span className="report-card__val">{data.total}</span>
            </div>
            <div className="report-card">
              <span className="report-card__label">Paquetes escaneados</span>
              <span className="report-card__val">{data.scanned}</span>
            </div>
          </div>

          <h3 className="report-section-title">Estadísticas de escaneo</h3>

          <div className="report-stats-grid">
            {STAT_CARDS.map((c) => (
              <button key={c.key} type="button" className="report-stat" onClick={() => openCategory(c.key)}>
                <span className="report-stat__top">
                  <span>{c.label}</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </span>
                <span className="report-stat__val">{data[c.key] ?? 0}</span>
                <span className="report-stat__desc">{c.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="report-foot">
          <button type="button" className="btn btn--primary" onClick={handleExport}>
            {exported ? <Check size={18} aria-hidden="true" /> : <Download size={18} aria-hidden="true" />}
            {exported ? "Reporte exportado" : "Exportar Excel"}
          </button>
        </div>
      </div>
    </div>
  );
}
