import React from "react";
import { Eye, ScanLine, Search, X } from "lucide-react";
import iconContainerSvg from "../assets/icon-container.svg";
import iconPackageSvg from "../assets/icon-package.svg";

export function StatusPill({ status, partialDetail }) {
  if (status === "Confirmado") {
    return (
      <span className="inline-flex items-center justify-center px-[10px] py-[3px] rounded-full text-[13px] leading-[18px] font-medium whitespace-nowrap bg-[var(--primary-100)] text-[var(--primary-main)]">
        Confirmado
      </span>
    );
  }
  if (status === "Parcial") {
    return (
      <span className="inline-flex items-center justify-center px-[10px] py-[3px] rounded-full text-[13px] leading-[18px] font-medium whitespace-nowrap bg-[var(--warning-background)] text-[var(--palette-light-orange-800)]">
        {partialDetail ? `Parcial (${partialDetail})` : "Parcial"}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center px-[10px] py-[3px] rounded-full text-[13px] leading-[18px] font-medium whitespace-nowrap bg-[var(--surface-secondary)] text-[var(--text-medium)]">
      Esperado
    </span>
  );
}

function TypeBadge({ kind }) {
  const isMacro = kind === "macro";
  return (
    <span
      className={[
        "inline-flex items-center px-[5px] py-[0.5px] rounded-[4px] text-[10px] leading-[14px] font-semibold tracking-[0.02em] uppercase shrink-0",
        isMacro
          ? "bg-[var(--palette-light-neutral-200)] text-[var(--palette-light-neutral-700)]"
          : "bg-[var(--surface-secondary)] text-[var(--text-medium)] border border-[var(--border-default)]",
      ].join(" ")}
    >
      {isMacro ? "Macro" : "Suelto"}
    </span>
  );
}

export default function ControlTables({
  rows, // [{ kind: "macro"|"container", item, matchingChildIds?: string[], allChildrenCount?: number, confirmedChildren?: number, totalPackages?: number }]
  totalContainersCount,
  totalUnitsCount,
  macrosCount,
  looseCount,
  searchQuery,
  onSearchChange,
  statusFilter,
  onToggleStatusFilter,
  selectedManifestId,
  onClearManifestFilter,
  onOpenMacro,
  onQuickScanCode,
}) {
  return (
    <div className="w-full lg:flex-1 min-w-0 bg-[var(--surface-paper)] rounded-[var(--radius-outer-surface)] px-[16px] pt-[14px] pb-[16px] flex flex-col gap-[14px]">
      {/* Unified Header */}
      <div className="flex flex-wrap items-center justify-between gap-[10px] pb-[10px] border-b border-[var(--border-divider)]">
        <div className="flex items-center gap-[8px] flex-wrap">
          <h2 className="m-0 text-[15px] leading-[20px] font-semibold text-[var(--text-high)]">
            Listado de control
          </h2>
          <span className="h-[20px] min-w-[20px] px-[7px] rounded-full inline-flex items-center justify-center text-[12px] font-semibold leading-[16px] bg-[var(--primary-main)] text-white">
            {totalContainersCount} cont.
          </span>
          <span className="text-[12px] leading-[16px] text-[var(--text-medium)]">
            {totalUnitsCount} unidades ({macrosCount} macros · {looseCount} sueltos)
          </span>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex items-center gap-[8px] flex-wrap">
          <div className="relative w-[229px]">
            <Search
              size={18}
              className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--text-low)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar macro, contenedor..."
              aria-label="Buscar macrocontenedor, contenedor o manifiesto"
              className="go-focus w-full h-[36px] pl-[38px] pr-[30px] rounded-[var(--radius-inputs)] bg-[var(--surface-paper)] border border-[var(--border-default)] text-[14px] text-[var(--text-high)] placeholder:text-[var(--text-low)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="absolute right-[8px] top-1/2 -translate-y-1/2 text-[var(--text-low)] hover:text-[var(--text-high)]"
                aria-label="Limpiar búsqueda"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {selectedManifestId && (
            <button
              type="button"
              onClick={onClearManifestFilter}
              className="h-[30px] px-[10px] rounded-full bg-[var(--primary-100)] border border-[var(--primary-main)] text-[var(--primary-900)] text-[12px] font-medium inline-flex items-center gap-[6px]"
            >
              <span>Manifiesto: {selectedManifestId}</span>
              <X size={13} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-[8px]">
          {[
            { key: "Esperado", label: "Esperados" },
            { key: "Confirmado", label: "Confirmado" },
          ].map((chip) => {
            const active = statusFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => onToggleStatusFilter(chip.key)}
                aria-pressed={active}
                className={[
                  "h-[36px] px-[12px] rounded-full border text-[14px] leading-[18px] transition-colors inline-flex items-center justify-center",
                  active
                    ? "bg-[var(--primary-100)] border-[var(--primary-main)] text-[var(--primary-900)] font-medium"
                    : "bg-[var(--surface-paper)] border-[var(--border-default)] text-[var(--text-medium)] font-normal hover:bg-[var(--surface-secondary)]",
                ].join(" ")}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Table (Modal for Macro details) */}
      <div className="w-full min-w-0 border border-[var(--border-default)] rounded-[var(--radius-inner-surface)] overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="bg-[var(--surface-secondary)] h-[36px] text-[12px] leading-[16px] text-[var(--text-high)]">
                <th className="font-normal pl-[12px] pr-[6px]">Nº de seguimiento</th>
                <th className="font-normal px-[6px] text-center">Control</th>
                <th className="font-normal px-[6px] text-center">Contenedores</th>
                <th className="font-normal px-[6px] text-center">Paquetes</th>
                <th className="font-normal pl-[6px] pr-[12px] text-center">Controlado en</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-[40px] px-[16px] text-center text-[14px] text-[var(--text-medium)]"
                  >
                    No hay unidades de carga que coincidan con los filtros actuales.
                  </td>
                </tr>
              ) : (
                rows.map((entry) => {
                  if (entry.kind === "container") {
                    const c = entry.item;
                    return (
                      <tr
                        key={c.id}
                        className={[
                          "h-[56px] border-t border-[var(--border-default)] transition-colors group",
                          c.justConfirmed
                            ? "bg-[#f1f9ec59] hover:bg-[#f1f9ec99]"
                            : "bg-[var(--surface-paper)] hover:bg-[var(--surface-secondary)]/50",
                        ].join(" ")}
                      >
                        <td className="pl-[12px] pr-[6px] py-[8px]">
                          <div className="flex items-center justify-between gap-[6px]">
                            <div className="min-w-0">
                              <div className="text-[13px] min-[1400px]:text-[14px] leading-[18px] font-semibold text-[var(--text-high)] whitespace-nowrap">
                                {c.id}
                              </div>
                              <div className="flex items-center gap-[5px] text-[12px] leading-[16px] text-[var(--text-medium)] whitespace-nowrap">
                                <TypeBadge kind="container" />
                                <span>{c.manifestShort}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onQuickScanCode(c.id)}
                              title={`Escanear ${c.id}`}
                              aria-label={`Escanear ${c.id}`}
                              className="hidden group-hover:inline-flex focus:inline-flex w-[24px] h-[24px] rounded-[6px] items-center justify-center text-[var(--text-medium)] hover:text-[var(--primary-main)] hover:bg-[var(--primary-100)] transition-all shrink-0"
                            >
                              <ScanLine size={14} />
                            </button>
                          </div>
                        </td>

                        <td className="px-[6px] text-center">
                          <StatusPill status={c.status} />
                        </td>

                        <td className="px-[6px] text-center text-[13px] text-[var(--text-low)]">
                          --
                        </td>

                        <td className="px-[6px] text-center">
                          <span className="inline-flex items-center gap-[4px] h-[26px] px-[8px] rounded-full bg-[var(--surface-secondary)] text-[13px] min-[1400px]:text-[14px] font-medium text-[var(--text-medium)]">
                            <img src={iconPackageSvg} alt="" className="w-[15px] h-[15px] shrink-0" />
                            <span>{c.packages}</span>
                          </span>
                        </td>

                        <td className="pl-[6px] pr-[12px] text-center text-[12px] leading-[16px] text-[var(--text-medium)] whitespace-nowrap">
                          {c.controlledAt}
                        </td>
                      </tr>
                    );
                  }

                  const {
                    item: macro,
                    matchingChildIds = [],
                    allChildrenCount,
                    confirmedChildren,
                    totalPackages,
                  } = entry;

                  return (
                    <tr
                      key={macro.id}
                      onClick={() => onOpenMacro(macro.id)}
                      className={[
                        "h-[56px] border-t border-[var(--border-default)] cursor-pointer transition-colors group",
                        macro.justConfirmed
                          ? "bg-[#f1f9ec59] hover:bg-[#f1f9ec99]"
                          : "bg-[var(--surface-paper)] hover:bg-[var(--surface-secondary)]/60",
                      ].join(" ")}
                    >
                      <td className="pl-[12px] pr-[6px] py-[8px]">
                        <div className="flex items-center justify-between gap-[6px]">
                          <div className="min-w-0">
                            <div className="text-[13px] min-[1400px]:text-[14px] leading-[18px] font-semibold text-[var(--text-high)] group-hover:text-[var(--primary-main)] transition-colors whitespace-nowrap">
                              {macro.id}
                            </div>
                            <div className="flex items-center gap-[5px] text-[12px] leading-[16px] text-[var(--text-medium)] whitespace-nowrap">
                              <TypeBadge kind="macro" />
                              <span>{macro.manifestShort}</span>
                            </div>
                            {matchingChildIds.length > 0 && (
                              <div className="mt-[4px]">
                                <span className="inline-flex items-center px-[6px] py-[1px] rounded-[4px] bg-[var(--palette-light-yellow-100)] border border-[var(--palette-light-yellow-300)] text-[11px] leading-[15px] font-medium text-[var(--palette-light-yellow-1000)]">
                                  Incluye: {matchingChildIds[0]}
                                  {matchingChildIds.length > 1
                                    ? ` (+${matchingChildIds.length - 1})`
                                    : ""}
                                </span>
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickScanCode(macro.id);
                            }}
                            title={`Escanear ${macro.id}`}
                            aria-label={`Escanear ${macro.id}`}
                            className="hidden group-hover:inline-flex focus:inline-flex w-[24px] h-[24px] rounded-[6px] items-center justify-center text-[var(--text-medium)] hover:text-[var(--primary-main)] hover:bg-[var(--primary-100)] transition-all shrink-0"
                          >
                            <ScanLine size={14} />
                          </button>
                        </div>
                      </td>

                      <td className="px-[6px] text-center">
                        <StatusPill
                          status={macro.status}
                          partialDetail={
                            macro.status === "Parcial"
                              ? `${confirmedChildren}/${allChildrenCount}`
                              : undefined
                          }
                        />
                      </td>

                      <td className="px-[6px] text-center">
                        <span className="inline-flex items-center gap-[4px] h-[26px] px-[8px] rounded-full bg-[var(--surface-secondary)] text-[13px] min-[1400px]:text-[14px] font-medium text-[var(--text-medium)]">
                          <img
                            src={iconContainerSvg}
                            alt=""
                            className="w-[15px] h-[15px] shrink-0"
                          />
                          <span>
                            {macro.status === "Parcial"
                              ? `${confirmedChildren}/${allChildrenCount}`
                              : allChildrenCount}
                          </span>
                        </span>
                      </td>

                      <td className="px-[6px] text-center">
                        <span className="inline-flex items-center gap-[4px] h-[26px] px-[8px] rounded-full bg-[var(--surface-secondary)] text-[13px] min-[1400px]:text-[14px] font-medium text-[var(--text-medium)]">
                          <img
                            src={iconPackageSvg}
                            alt=""
                            className="w-[15px] h-[15px] shrink-0"
                          />
                          <span>{totalPackages}</span>
                        </span>
                      </td>

                      <td className="pl-[6px] pr-[12px] text-center whitespace-nowrap">
                        <div className="inline-flex items-center justify-center gap-[6px]">
                          <span className="text-[12px] leading-[16px] text-[var(--text-medium)]">
                            {macro.controlledAt}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenMacro(macro.id);
                            }}
                            title={`Ver contenedores de ${macro.id}`}
                            aria-label={`Ver contenedores de ${macro.id}`}
                            className="w-[24px] h-[24px] rounded-[6px] inline-flex items-center justify-center text-[var(--text-low)] group-hover:text-[var(--primary-main)] hover:bg-[var(--surface-tertiary)] transition-colors"
                          >
                            <Eye size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
