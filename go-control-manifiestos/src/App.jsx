import React, { useMemo, useRef, useState } from "react";
import { CheckCircle2, Download, Printer, X } from "lucide-react";
import {
  INITIAL_CONTAINERS,
  INITIAL_MACROS,
  INITIAL_MANIFESTS,
  INITIAL_TIMESTAMP,
  OPERATOR_NAME,
  formatNowDateTime,
  formatNowFullTimestamp,
} from "./data/manifiestosData.js";
import { Sidebar, Topbar } from "./components/Shell.jsx";
import ScanSection from "./components/ScanSection.jsx";
import ControlTables from "./components/ControlTables.jsx";
import ManifestsPanel from "./components/ManifestsPanel.jsx";
import MacroDetailModal from "./components/MacroDetailModal.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [containers, setContainers] = useState(INITIAL_CONTAINERS);
  const [macros, setMacros] = useState(INITIAL_MACROS);
  const [scanInput, setScanInput] = useState("");
  const [scanResult, setScanResult] = useState({ status: "waiting", code: "" });
  const [tableSearch, setTableSearch] = useState("");
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(null); // null | "Esperado" | "Confirmado"
  const [selectedManifestId, setSelectedManifestId] = useState(null);
  const [openMacroId, setOpenMacroId] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null); // null | "continue" | "cancel"
  const [lastControlledAt, setLastControlledAt] = useState(INITIAL_TIMESTAMP);
  const [hasSessionScans, setHasSessionScans] = useState(false);
  const [toast, setToast] = useState(null);

  const scanInputRef = useRef(null);

  const showToast = (message) => {
    const id = Date.now();
    setToast({ id, message });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 4000);
  };

  // Estado derivado de cada macrocontenedor según sus contenedores hijos
  const macrosWithComputed = useMemo(() => {
    return macros.map((macro) => {
      const children = containers.filter((c) => c.macroId === macro.id);
      const confirmedChildren = children.filter((c) => c.status === "Confirmado").length;
      const totalPackages = children.reduce((sum, c) => sum + c.packages, 0);

      let computedStatus = macro.status;
      if (children.length > 0) {
        if (confirmedChildren === children.length) {
          computedStatus = "Confirmado";
        } else if (confirmedChildren > 0) {
          computedStatus = "Parcial";
        } else {
          computedStatus = "Esperado";
        }
      }

      return {
        ...macro,
        status: computedStatus,
        children,
        allChildrenCount: children.length,
        confirmedChildren,
        totalPackages,
      };
    });
  }, [macros, containers]);

  const looseContainers = useMemo(
    () => containers.filter((c) => !c.macroId),
    [containers]
  );

  // Progreso por manifiesto basado en contenedores reales (incluye sueltos y contenidos en macros)
  const manifestsProgress = useMemo(() => {
    return INITIAL_MANIFESTS.map((manifest) => {
      const list = containers.filter((c) => c.manifestId === manifest.id);
      const confirmedInSessionOrManifest =
        manifest.id === "MFPR0590-20260373-5"
          ? list.filter((c) => c.justConfirmed).length
          : list.filter((c) => c.status === "Confirmado").length;
      const total = list.length;
      const pct = total ? Math.round((confirmedInSessionOrManifest / total) * 100) : 0;
      return {
        ...manifest,
        completed: confirmedInSessionOrManifest,
        total,
        pct,
      };
    });
  }, [containers]);

  const effectiveQuery = (tableSearch || globalSearch).trim().toLowerCase();

  // Construimos el listado unificado (Macrocontenedores + Contenedores sueltos)
  const unifiedRows = useMemo(() => {
    const matchesStatus = (status) => {
      if (!statusFilter) return true;
      if (statusFilter === "Esperado") {
        return status === "Esperado" || status === "Parcial";
      }
      return status === statusFilter;
    };

    const macroEntries = macrosWithComputed
      .filter((m) => {
        if (selectedManifestId && m.manifestId !== selectedManifestId) return false;
        if (!matchesStatus(m.status)) {
          const hasMatchingChildByStatus = m.children.some((c) =>
            statusFilter === "Confirmado"
              ? c.status === "Confirmado"
              : c.status === "Esperado"
          );
          if (!hasMatchingChildByStatus) return false;
        }
        if (!effectiveQuery) return true;
        const selfMatch = `${m.id} ${m.manifestId} ${m.manifestShort}`
          .toLowerCase()
          .includes(effectiveQuery);
        const childMatch = m.children.some((c) =>
          c.id.toLowerCase().includes(effectiveQuery)
        );
        return selfMatch || childMatch;
      })
      .map((m) => {
        const selfMatch =
          effectiveQuery &&
          `${m.id} ${m.manifestId} ${m.manifestShort}`
            .toLowerCase()
            .includes(effectiveQuery);
        const matchingChildIds =
          effectiveQuery && !selfMatch
            ? m.children
                .filter((c) => c.id.toLowerCase().includes(effectiveQuery))
                .map((c) => c.id)
            : [];

        return {
          kind: "macro",
          item: m,
          matchingChildIds,
          allChildrenCount: m.allChildrenCount,
          confirmedChildren: m.confirmedChildren,
          totalPackages: m.totalPackages,
          justConfirmed: m.justConfirmed,
        };
      });

    const looseEntries = looseContainers
      .filter((c) => {
        if (selectedManifestId && c.manifestId !== selectedManifestId) return false;
        if (!matchesStatus(c.status)) return false;
        if (!effectiveQuery) return true;
        const hay = `${c.id} ${c.manifestId} ${c.manifestShort}`.toLowerCase();
        return hay.includes(effectiveQuery);
      })
      .map((c) => ({
        kind: "container",
        item: c,
        justConfirmed: c.justConfirmed,
      }));

    // Orden: recién confirmados en sesión arriba, luego macros y sueltos
    return [...macroEntries, ...looseEntries].sort((a, b) => {
      if (a.justConfirmed !== b.justConfirmed) return a.justConfirmed ? -1 : 1;
      return 0;
    });
  }, [
    macrosWithComputed,
    looseContainers,
    selectedManifestId,
    statusFilter,
    effectiveQuery,
  ]);

  const openMacro = useMemo(
    () => macrosWithComputed.find((m) => m.id === openMacroId) || null,
    [macrosWithComputed, openMacroId]
  );

  const openMacroContainers = useMemo(() => {
    if (!openMacroId) return [];
    return containers.filter((c) => c.macroId === openMacroId);
  }, [containers, openMacroId]);

  const sessionStats = useMemo(
    () => ({
      macrosConfirmed: macrosWithComputed.filter(
        (m) => m.justConfirmed && m.status === "Confirmado"
      ).length,
      containersConfirmed: containers.filter((c) => c.justConfirmed).length,
    }),
    [macrosWithComputed, containers]
  );

  const handleScan = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;

    setScanInput(code);
    const nowShort = formatNowDateTime();
    const nowFull = formatNowFullTimestamp();

    const targetMacro = macrosWithComputed.find((m) => m.id.toUpperCase() === code);
    if (targetMacro) {
      if (targetMacro.status === "Confirmado") {
        setScanResult({ status: "already_confirmed", code: targetMacro.id });
      } else {
        setMacros((prev) => {
          const updated = {
            ...prev.find((m) => m.id === targetMacro.id),
            status: "Confirmado",
            controlledAt: nowShort,
            justConfirmed: true,
          };
          return [updated, ...prev.filter((m) => m.id !== targetMacro.id)];
        });

        setContainers((prev) => {
          const matching = prev
            .filter((c) => c.macroId === targetMacro.id)
            .map((c) => ({
              ...c,
              status: "Confirmado",
              controlledAt: nowShort,
              justConfirmed: true,
            }));
          const others = prev.filter((c) => c.macroId !== targetMacro.id);
          return [...matching, ...others];
        });

        setLastControlledAt(nowFull);
        setHasSessionScans(true);
        setScanResult({ status: "success", code: targetMacro.id });
      }
      setTimeout(() => scanInputRef.current?.select(), 0);
      return;
    }

    const targetContainer = containers.find((c) => c.id.toUpperCase() === code);
    if (targetContainer) {
      if (targetContainer.status === "Confirmado") {
        setScanResult({ status: "already_confirmed", code: targetContainer.id });
      } else {
        const nextContainers = [
          {
            ...targetContainer,
            status: "Confirmado",
            controlledAt: nowShort,
            justConfirmed: true,
          },
          ...containers.filter((c) => c.id !== targetContainer.id),
        ];
        setContainers(nextContainers);

        if (targetContainer.macroId) {
          const siblings = nextContainers.filter(
            (c) => c.macroId === targetContainer.macroId
          );
          const allConfirmed = siblings.every((c) => c.status === "Confirmado");
          setMacros((prev) => {
            const target = prev.find((m) => m.id === targetContainer.macroId);
            if (!target) return prev;
            const updated = {
              ...target,
              status: allConfirmed ? "Confirmado" : "Parcial",
              controlledAt: nowShort,
              justConfirmed: true,
            };
            return [updated, ...prev.filter((m) => m.id !== target.id)];
          });
        }

        setLastControlledAt(nowFull);
        setHasSessionScans(true);
        setScanResult({ status: "success", code: targetContainer.id });
      }
      setTimeout(() => scanInputRef.current?.select(), 0);
      return;
    }

    setScanResult({ status: "not_found", code });
    setTimeout(() => scanInputRef.current?.select(), 0);
  };

  const handleResetSession = () => {
    setContainers(INITIAL_CONTAINERS);
    setMacros(INITIAL_MACROS);
    setScanInput("");
    setScanResult({ status: "waiting", code: "" });
    setLastControlledAt(INITIAL_TIMESTAMP);
    setHasSessionScans(false);
    setStatusFilter(null);
    setSelectedManifestId(null);
    setTableSearch("");
    setConfirmDialog(null);
    showToast("Sesión de control reiniciada al estado inicial.");
  };

  const handleConfirmPreentry = () => {
    setConfirmDialog(null);
    showToast(
      `Preingreso confirmado (${sessionStats.containersConfirmed} contenedores, ${sessionStats.macrosConfirmed} macrocontenedores).`
    );
    setContainers((prev) => prev.map((c) => ({ ...c, justConfirmed: false })));
    setMacros((prev) => prev.map((m) => ({ ...m, justConfirmed: false })));
    setHasSessionScans(false);
    setScanInput("");
    setScanResult({ status: "waiting", code: "" });
  };

  const handleDownloadCsv = () => {
    const headers = [
      "Tipo",
      "Tracking",
      "Manifiesto",
      "Macro contenedor",
      "Control",
      "Paquetes",
      "Controlado en",
    ];

    const csvRows = [];
    unifiedRows.forEach((entry) => {
      if (entry.kind === "macro") {
        csvRows.push([
          "Macrocontenedor",
          entry.item.id,
          entry.item.manifestId,
          "--",
          entry.item.status,
          entry.totalPackages,
          entry.item.controlledAt,
        ]);
        entry.item.children.forEach((child) => {
          csvRows.push([
            "Contenedor",
            child.id,
            child.manifestId,
            entry.item.id,
            child.status,
            child.packages,
            child.controlledAt,
          ]);
        });
      } else {
        const c = entry.item;
        csvRows.push([
          "Contenedor suelto",
          c.id,
          c.manifestId,
          "--",
          c.status,
          c.packages,
          c.controlledAt,
        ]);
      }
    });

    const csv = [headers, ...csvRows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "control-manifiestos.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exportado control-manifiestos.csv.");
  };

  return (
    <div className="flex min-h-screen bg-[var(--surface-secondary)] text-[var(--text-high)]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        onSelectNav={(label) =>
          showToast(`Sección "${label}" seleccionada (prototipo en Control de manifiestos).`)
        }
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <Topbar
          globalSearch={globalSearch}
          onGlobalSearchChange={setGlobalSearch}
          onQuickFillScan={(code) => {
            setScanInput(code);
            scanInputRef.current?.focus();
          }}
        />

        <main className="w-full max-w-[var(--viewport-max-width)] mx-auto px-4 sm:px-[24px] min-[1400px]:px-[44px] py-[24px] flex flex-col gap-[24px] flex-1">
          {/* Page Header */}
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center justify-between gap-[12px]">
              <h1 className="m-0 text-[26px] sm:text-[32px] leading-[40px] font-medium text-[var(--text-high)]">
                Control de manifiestos
              </h1>
              <div className="flex items-center gap-[8px] shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Imprimir control de manifiestos"
                  title="Imprimir"
                  className="w-[36px] h-[36px] rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] inline-flex items-center justify-center text-[var(--text-high)] hover:bg-[var(--surface-secondary)] transition-colors"
                >
                  <Printer size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  aria-label="Descargar reporte CSV"
                  title="Descargar CSV"
                  className="w-[36px] h-[36px] rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] inline-flex items-center justify-center text-[var(--text-high)] hover:bg-[var(--surface-secondary)] transition-colors"
                >
                  <Download size={18} />
                </button>
              </div>
            </div>
            <p className="m-0 text-[14px] leading-[18px] text-[var(--text-medium)]">
              Controlado en {lastControlledAt} por {OPERATOR_NAME}
            </p>
          </div>

          {/* Scan Section */}
          <ScanSection
            inputValue={scanInput}
            onInputChange={setScanInput}
            onScan={handleScan}
            scanResult={scanResult}
            inputRef={scanInputRef}
          />

          {/* Bottom Split: Unified Table + Manifest Cards */}
          <div className="flex flex-col lg:flex-row gap-[24px] items-start w-full flex-1 min-w-0">
            <ControlTables
              rows={unifiedRows}
              totalContainersCount={containers.length}
              totalUnitsCount={macros.length + looseContainers.length}
              macrosCount={macros.length}
              looseCount={looseContainers.length}
              searchQuery={tableSearch}
              onSearchChange={setTableSearch}
              statusFilter={statusFilter}
              onToggleStatusFilter={(key) =>
                setStatusFilter((prev) => (prev === key ? null : key))
              }
              selectedManifestId={selectedManifestId}
              onClearManifestFilter={() => setSelectedManifestId(null)}
              onOpenMacro={(macroId) => setOpenMacroId(macroId)}
              onQuickScanCode={handleScan}
            />

            <ManifestsPanel
              manifestsProgress={manifestsProgress}
              selectedManifestId={selectedManifestId}
              onSelectManifest={setSelectedManifestId}
            />
          </div>
        </main>

        {/* Sticky Footer */}
        <footer className="sticky bottom-0 z-10 bg-[var(--surface-paper)] border-t border-[var(--border-default)] shadow-[0px_0px_2px_rgba(0,0,0,0.04),0px_-8px_8px_rgba(0,0,0,0.08)] px-4 sm:px-[44px] py-[12px] flex items-center justify-end gap-[12px]">
          <button
            type="button"
            onClick={() =>
              hasSessionScans
                ? setConfirmDialog("cancel")
                : showToast("No hay cambios pendientes para cancelar.")
            }
            className="h-[44px] min-w-[96px] px-[18px] py-[12px] rounded-[var(--radius-buttons)] text-[16px] leading-[20px] font-semibold text-[var(--text-high)] hover:bg-[var(--surface-secondary)] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={!hasSessionScans}
            onClick={() => setConfirmDialog("continue")}
            className={[
              "h-[44px] min-w-[96px] px-[18px] py-[12px] rounded-[var(--radius-buttons)] text-[16px] leading-[20px] font-semibold transition-colors",
              hasSessionScans
                ? "bg-[var(--primary-main)] hover:bg-[var(--primary-800)] text-white shadow-[0px_3px_3px_rgba(148,163,184,0.15)]"
                : "bg-[#e2e8f080] text-white cursor-not-allowed",
            ].join(" ")}
          >
            Continuar
          </button>
        </footer>
      </div>

      {/* Modal: Detalles de macro */}
      <MacroDetailModal
        macro={openMacro}
        containers={openMacroContainers}
        highlightQuery={effectiveQuery}
        onQuickScanCode={handleScan}
        onClose={() => setOpenMacroId(null)}
      />

      {/* Confirm Dialog (Continuar / Cancelar) */}
      <ConfirmDialog
        open={!!confirmDialog}
        mode={confirmDialog}
        sessionStats={sessionStats}
        onConfirm={
          confirmDialog === "continue" ? handleConfirmPreentry : handleResetSession
        }
        onClose={() => setConfirmDialog(null)}
      />

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-[80px] right-[24px] z-50 max-w-[380px] bg-[var(--palette-light-neutral-1000)] text-white px-[16px] py-[12px] rounded-[12px] shadow-[var(--shadow-lg)] flex items-center gap-[10px] text-[13px] leading-[18px] animate-modal"
        >
          <CheckCircle2 size={18} className="text-[var(--primary-400)] shrink-0" />
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-white/70 hover:text-white shrink-0"
            aria-label="Cerrar notificación"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
