import React from "react";
import { CheckCircle2, X } from "lucide-react";

export default function ConfirmDialog({
  open,
  mode, // "continue" | "cancel"
  sessionStats,
  onConfirm,
  onClose,
}) {
  if (!open) return null;

  const isContinue = mode === "continue";

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--surface-backdrop)] flex items-center justify-center p-[16px] animate-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[460px] bg-[var(--surface-paper)] rounded-[var(--radius-outer-surface)] shadow-[var(--shadow-xl)] overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-[24px] py-[20px] border-b border-[var(--border-divider)] flex items-center justify-between gap-[12px]">
          <div className="flex items-center gap-[10px]">
            {isContinue && (
              <CheckCircle2 size={22} className="text-[var(--primary-main)] shrink-0" />
            )}
            <h2 className="m-0 text-[18px] leading-[24px] font-semibold text-[var(--text-high)]">
              {isContinue
                ? "Confirmar preingreso de manifiestos"
                : "¿Cancelar el control actual?"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar diálogo"
            className="w-[34px] h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-medium)] hover:bg-[var(--surface-secondary)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-[24px] flex flex-col gap-[16px]">
          {isContinue ? (
            <>
              <p className="m-0 text-[14px] leading-[20px] text-[var(--text-medium)]">
                Se registrará el preingreso con los elementos confirmados en esta sesión:
              </p>
              <div className="grid grid-cols-2 gap-[12px]">
                <div className="p-[12px] rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--border-default)]">
                  <div className="text-[12px] text-[var(--text-medium)]">
                    Macrocontenedores
                  </div>
                  <div className="text-[22px] font-semibold text-[var(--text-high)] mt-[2px]">
                    {sessionStats.macrosConfirmed}
                  </div>
                </div>
                <div className="p-[12px] rounded-[10px] bg-[var(--primary-100)] border border-[var(--primary-200)]">
                  <div className="text-[12px] text-[var(--primary-900)]">
                    Contenedores confirmados
                  </div>
                  <div className="text-[22px] font-semibold text-[var(--primary-900)] mt-[2px]">
                    {sessionStats.containersConfirmed}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="m-0 text-[14px] leading-[20px] text-[var(--text-medium)]">
              Se descartarán los escaneos realizados en esta sesión y la pantalla volverá al estado inicial.
            </p>
          )}
        </div>

        <div className="px-[24px] py-[16px] border-t border-[var(--border-divider)] flex items-center justify-end gap-[12px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[40px] px-[16px] rounded-[var(--radius-buttons)] text-[14px] font-semibold text-[var(--text-high)] hover:bg-[var(--surface-secondary)] transition-colors"
          >
            Volver
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={[
              "h-[40px] px-[18px] rounded-[var(--radius-buttons)] text-[14px] font-semibold text-white transition-colors",
              isContinue
                ? "bg-[var(--primary-main)] hover:bg-[var(--primary-800)]"
                : "bg-[var(--error-text)] hover:opacity-90",
            ].join(" ")}
          >
            {isContinue ? "Confirmar preingreso" : "Reiniciar control"}
          </button>
        </div>
      </div>
    </div>
  );
}
