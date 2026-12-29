import React, { useMemo, useRef, useState } from "react";
import { ORDERS, SEED_ORDER_HISTORY, SEED_ROWS, nowStr, resolveScan } from "./data.js";
import { Sidebar, Topbar } from "./components/Shell.jsx";
import ControlDeCarga from "./components/ControlDeCarga.jsx";
import Reverificacion from "./components/Reverificacion.jsx";
import { FinishDialog, OrderSelectModal, ReportModal, ScanResultOverlay } from "./components/Dialogs.jsx";

/**
 * Flujo: Control de carga → (Reverificar) Modal de órdenes → Reverificación
 *        → escaneo con resultado a pantalla completa → Finalizar (otra ruta / todo el proceso)
 */
export default function App() {
  const [screen, setScreen] = useState("list");   // "list" | "rev"
  const [revMode, setRevMode] = useState("single"); // "single" | "all"
  const [activeIds, setActiveIds] = useState(["205"]);
  const [done, setDone] = useState({});             // órdenes ya reverificadas en este lote
  const [modal, setModal] = useState(null);         // null | { initial: string[] }
  const [finishOpen, setFinishOpen] = useState(false);
  const [rowsByOrder, setRowsByOrder] = useState(SEED_ROWS);
  const [unifiedExtras, setUnifiedExtras] = useState([]);
  const [result, setResult] = useState(null);
  const [reportScope, setReportScope] = useState(null); // null | "all" | "order"
  const [orderHistory, setOrderHistory] = useState(SEED_ORDER_HISTORY);
  const [batchReport, setBatchReport] = useState({
    total: 52, scanned: 0, verificado: 0, sobrante: 0, fueraCobertura: 0, previo: 0, faltantes: 52,
    samples: { verificado: [], sobrante: [], fueraCobertura: [], previo: [], faltantes: [] },
  });
  const restoreFocus = useRef(null);
  const seqRef = useRef(0);

  const activeOrders = useMemo(() => activeIds.map((id) => ORDERS[id]), [activeIds]);
  const rows = useMemo(() => {
    if (revMode !== "all" || activeIds.length <= 1) return rowsByOrder[activeIds[0]] || [];
    const merged = [...unifiedExtras, ...activeIds.flatMap((id) => rowsByOrder[id] || [])];
    return merged.sort((a, b) => (b.seq || 0) - (a.seq || 0));
  }, [revMode, activeIds, rowsByOrder, unifiedExtras]);

  const orderProgress = useMemo(() => {
    const map = {};
    activeIds.forEach((id) => { map[id] = (rowsByOrder[id] || []).filter((r) => r.kind === "ok").length; });
    return map;
  }, [activeIds, rowsByOrder]);

  const stats = useMemo(() => {
    const expected = activeOrders.reduce((sum, o) => sum + o.expected, 0);
    const ok = rows.filter((r) => r.kind === "ok").length;
    return { expected, ok, missing: Math.max(0, expected - ok), extra: rows.length - ok, pct: expected ? Math.round((ok / expected) * 100) : 0 };
  }, [rows, activeOrders]);

  const pending = Object.values(ORDERS).filter((o) => !done[o.id] && !activeIds.includes(o.id));

  const recordSession = () => {
    if (screen !== "rev") return;
    const okCodes = rows.filter((r) => r.kind === "ok").map((r) => r.code);
    const extraCodes = rows.filter((r) => r.kind !== "ok").map((r) => r.code);
    if (revMode === "all") {
      setBatchReport({
        total: stats.expected,
        scanned: rows.length,
        verificado: stats.ok,
        sobrante: stats.extra,
        fueraCobertura: 0,
        previo: 0,
        faltantes: stats.missing,
        samples: { verificado: okCodes, sobrante: extraCodes, fueraCobertura: [], previo: [], faltantes: [] },
      });
    } else if (activeOrders[0]) {
      const o = activeOrders[0];
      const entry = {
        id: `hist-${o.id}`,
        orderId: o.id,
        orderCode: o.code,
        route: o.route,
        zone: o.zone,
        at: nowStr(),
        total: o.expected,
        scanned: rows.length,
        verificado: stats.ok,
        sobrante: stats.extra,
        fueraCobertura: 0,
        previo: 0,
        faltantes: stats.missing,
        samples: { verificado: okCodes, sobrante: extraCodes, fueraCobertura: [], previo: [], faltantes: [] },
      };
      setOrderHistory((prev) => [entry, ...prev.filter((h) => h.orderId !== o.id)]);
    }
  };

  const goList = () => { recordSession(); setScreen("list"); setModal(null); setFinishOpen(false); setDone({}); setUnifiedExtras([]); };

  const openFromList = () => {
    const first = Object.values(ORDERS).find((o) => !done[o.id]);
    setModal({ initial: first ? [first.id] : [] });
  };

  const confirmOrders = ({ mode, orderIds }) => {
    setRevMode(mode);
    setActiveIds(orderIds);
    setModal(null);
    setScreen("rev");
  };

  // TODO: reemplazar resolveScan por la llamada real al backend de reverificación
  const handleScan = (raw) => {
    restoreFocus.current = document.activeElement;
    const res = resolveScan(raw, activeIds);
    if (!rows.some((r) => r.code === res.code)) {
      const nextRow = { ...res.row, seq: ++seqRef.current };
      if (res.kind === "ok") {
        setRowsByOrder((prev) => ({ ...prev, [res.orderId]: [nextRow, ...(prev[res.orderId] || [])] }));
      } else if (revMode === "all" && activeIds.length > 1) {
        setUnifiedExtras((prev) => [nextRow, ...prev]);
      } else {
        const targetId = activeIds[0];
        setRowsByOrder((prev) => ({ ...prev, [targetId]: [nextRow, ...(prev[targetId] || [])] }));
      }
    }
    setResult(res);
  };

  const closeResult = () => { setResult(null); setTimeout(() => restoreFocus.current?.focus(), 0); };

  const finishNext = () => {
    recordSession();
    const nextDone = { ...done };
    activeIds.forEach((id) => { nextDone[id] = true; });
    setDone(nextDone); setFinishOpen(false);
    const remaining = Object.values(ORDERS).filter((o) => !nextDone[o.id]);
    if (remaining.length) { setModal({ initial: [remaining[0].id] }); }
  };

  return (
    <div className="layout">
      <Sidebar onGoList={goList} />
      <div className="content">
        <Topbar screen={screen} onGoList={goList} />
        {screen === "list"
          ? <ControlDeCarga onReverificar={openFromList} onOpenReport={(scope) => setReportScope(scope)} />
          : <Reverificacion mode={revMode} orders={activeOrders} orderProgress={orderProgress} rows={rows} stats={stats} onScan={handleScan} onFinish={() => setFinishOpen(true)} onExit={goList} />}
      </div>

      <OrderSelectModal open={!!modal} initial={modal?.initial ?? []} done={done} onClose={() => setModal(null)} onConfirm={confirmOrders} />
      <FinishDialog open={finishOpen} mode={revMode} orders={activeOrders} stats={stats} pending={pending}
        onNext={finishNext} onFinishAll={goList} onClose={() => setFinishOpen(false)} />
      <ReportModal open={!!reportScope} initialScope={reportScope || "all"} batchReport={batchReport} orderHistory={orderHistory} onClose={() => setReportScope(null)} />
      <ScanResultOverlay result={result} onClose={closeResult} />
    </div>
  );
}
