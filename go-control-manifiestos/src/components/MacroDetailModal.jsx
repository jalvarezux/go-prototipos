import React, { useEffect } from "react";
import { ScanLine, X } from "lucide-react";
import { StatusPill } from "./ControlTables.jsx";
import iconPackageSvg from "../assets/icon-package.svg";

export default function MacroDetailModal({
  macro,
  containers,
  highlightQuery = "",
  onQuickScanCode,
  onClose,
}) {
  useEffect(() => {
    if (!macro) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [macro, onClose]);

  if (!macro) return null;

  const totalPackages = containers.reduce((sum, c) => sum + c.packages, 0);
  const normalizedQuery = highlightQuery.trim().toLowerCase();

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--surface-backdrop)] flex items-center justify-center p-[16px] sm:p-[32px] animate-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="macro-modal-title"
    >
      <div
        className="w-full max-w-[832px] bg-[var(--surface-paper)] rounded-[var(--radius-outer-surface)] shadow-[var(--shadow-xl)] overflow-hidden animate-modal flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[var(--border-divider)] pl-[24px] pr-[12px] py-[20px] flex items-center justify-between gap-[16px] shrink-0">
          <div className="flex flex-col gap-[4px] min-w-0">
            <div className="flex items-center gap-[10px] flex-wrap">
              <h2
                id="macro-modal-title"
                className="m-0 text-[20px] leading-[24px] font-semibold text-[var(--text-high)] truncate"
              >
                {macro.id}
              </h2>
              <StatusPill
                status={macro.status}
                partialDetail={
                  macro.status === "Parcial"
                    ? `${macro.confirmedChildren}/${macro.allChildrenCount}`
                    : undefined
                }
              />
            </div>
            <p className="m-0 text-[16px] leading-[20px] font-normal text-[var(--text-medium)]">
              {macro.manifestId} · {containers.length} contenedores · {totalPackages} paquetes
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalles del macrocontenedor"
            className="w-[40px] h-[40px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors shrink-0"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div className="p-[24px] overflow-y-auto">
          <div className="border border-[var(--border-default)] rounded-[var(--radius-inner-surface)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="bg-[var(--surface-secondary)] h-[36px] text-[12px] leading-[16px] text-[var(--text-high)]">
                    <th className="font-normal px-[16px] w-[240px]">Nº de seguimiento</th>
                    <th className="font-normal px-[12px] text-center">Control</th>
                    <th className="font-normal px-[12px] text-center w-[96px]">Paquetes</th>
                    <th className="font-normal px-[12px] text-center">Controlado en</th>
                  </tr>
                </thead>
                <tbody>
                  {containers.map((c) => {
                    const isSearchMatch =
                      normalizedQuery && c.id.toLowerCase().includes(normalizedQuery);
                    return (
                      <tr
                        key={c.id}
                        className={[
                          "h-[56px] border-t border-[var(--border-default)] transition-colors group",
                          isSearchMatch
                            ? "bg-[var(--palette-light-yellow-100)]"
                            : c.justConfirmed
                              ? "bg-[#f1f9ec59]"
                              : "bg-[var(--surface-paper)] hover:bg-[var(--surface-secondary)]/40",
                        ].join(" ")}
                      >
                        <td className="px-[16px]">
                          <div className="flex items-center justify-between gap-[8px]">
                            <span className="text-[14px] leading-[18px] font-semibold text-[var(--text-high)]">
                              {c.id}
                            </span>
                            {onQuickScanCode && (
                              <button
                                type="button"
                                onClick={() => onQuickScanCode(c.id)}
                                title={`Escanear ${c.id}`}
                                aria-label={`Escanear ${c.id}`}
                                className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-[26px] h-[26px] rounded-[6px] inline-flex items-center justify-center text-[var(--text-medium)] hover:text-[var(--primary-main)] hover:bg-[var(--primary-100)] transition-all shrink-0"
                              >
                                <ScanLine size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-[12px] text-center">
                          <StatusPill status={c.status} />
                        </td>
                        <td className="px-[12px] text-center">
                          <span className="inline-flex items-center gap-[4px] h-[26px] px-[8px] rounded-full bg-[var(--surface-secondary)] text-[14px] font-medium text-[var(--text-medium)]">
                            <img
                              src={iconPackageSvg}
                              alt=""
                              className="w-[16px] h-[16px] shrink-0"
                            />
                            <span>{c.packages}</span>
                          </span>
                        </td>
                        <td className="px-[12px] text-center text-[12px] leading-[16px] text-[var(--text-medium)] whitespace-nowrap">
                          {c.controlledAt}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
