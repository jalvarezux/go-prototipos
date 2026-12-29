import React, { useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Globe2,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";

export default function ScopeConfirmModal({
  open,
  event,
  targetScope,
  country,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open || !event || !country) return null;

  const toAll = targetScope === "all";
  const selectedCount = event.selectedClients.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--surface-backdrop)] flex items-center justify-center p-4 sm:p-6 animate-backdrop"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="scope-modal-title"
        className="w-full max-w-[580px] bg-[var(--surface-paper)] rounded-[var(--radius-2xl)] shadow-[var(--shadow-xl)] border border-[var(--surface-tertiary)] overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--surface-tertiary)]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-[var(--radius-xl)] bg-[var(--primary-100)] text-[var(--primary-main)] flex items-center justify-center shrink-0">
              {toAll ? <Globe2 size={20} /> : <Users size={20} />}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  id="scope-modal-title"
                  className="m-0 text-[18px] leading-[24px] font-semibold text-[var(--text-high)]"
                >
                  Confirmar cambio de alcance en {country.name}
                </h2>
                <span className="inline-flex items-center h-5 px-2 rounded-full bg-[var(--surface-secondary)] border border-[var(--border-default)] text-[11px] font-mono font-semibold text-[var(--text-medium)]">
                  {event.ticket}
                </span>
              </div>
              <p className="mt-1 mb-0 text-[13px] text-[var(--text-medium)]">
                Evento: <strong className="font-semibold text-[var(--text-high)]">{event.title}</strong> · País:{" "}
                <strong className="font-semibold text-[var(--text-high)]">
                  {country.flag} {country.name}
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="w-8 h-8 rounded-[var(--radius-buttons)] inline-flex items-center justify-center text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors"
            aria-label="Cerrar modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-6 flex flex-col gap-4 bg-[var(--surface-secondary)]/45">
          {/* Comparativa Antes -> Después */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="p-3.5 rounded-[var(--radius-xl)] bg-[var(--surface-paper)] border border-[var(--border-default)]">
              <div className="text-[11px] font-semibold uppercase tracking-[0.03em] text-[var(--text-medium)]">
                Alcance actual
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[var(--text-high)]">
                {toAll ? "Solo clientes seleccionados" : "Todos los clientes"}
              </div>
              <div className="mt-0.5 text-[12px] text-[var(--text-medium)]">
                {toAll
                  ? `${selectedCount} clientes habilitados`
                  : `${country.totalClients} cuentas activas en ${country.name}`}
              </div>
            </div>

            <div className="flex justify-center text-[var(--text-medium)]">
              <ArrowRight size={18} className="rotate-90 sm:rotate-0" />
            </div>

            <div
              className={[
                "p-3.5 rounded-[var(--radius-xl)] border-1.5",
                toAll
                  ? "bg-[var(--primary-100)] border-[var(--primary-main)]"
                  : "bg-[var(--warning-background)] border-[var(--warning-border)]",
              ].join(" ")}
            >
              <div
                className={[
                  "text-[11px] font-semibold uppercase tracking-[0.03em]",
                  toAll ? "text-[var(--primary-900)]" : "text-[var(--warning-text)]",
                ].join(" ")}
              >
                Nuevo alcance
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[var(--text-high)]">
                {toAll ? "Todos los clientes" : "Solo clientes seleccionados"}
              </div>
              <div className="mt-0.5 text-[12px] text-[var(--text-medium)]">
                {toAll
                  ? `${country.totalClients} cuentas activas en ${country.name}`
                  : `Restringido a ${selectedCount} clientes piloto`}
              </div>
            </div>
          </div>

          {/* Detalle de impacto */}
          <div className="p-4 rounded-[var(--radius-xl)] bg-[var(--surface-paper)] border border-[var(--surface-tertiary)] flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--text-high)]">
              <AlertCircle size={15} className="text-[var(--primary-main)] shrink-0" />
              <span>Impacto operativo en {country.name}</span>
            </div>

            <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[13px] leading-[19px] text-[var(--text-medium)]">
              {toAll ? (
                <li>
                  Se habilitará el envío automático de <strong className="text-[var(--text-high)]">Salida a recorrido</strong>{" "}
                  para los <strong className="text-[var(--text-high)]">{country.totalClients} clientes</strong> de{" "}
                  {country.name} al iniciar ruta con control de carga confirmado.
                </li>
              ) : (
                <li>
                  Se dejará de enviar <strong className="text-[var(--text-high)]">Salida a recorrido</strong> a la base
                  general de {country.name}; solo recibirán el aviso los{" "}
                  <strong className="text-[var(--text-high)]">{selectedCount} clientes seleccionados</strong>.
                </li>
              )}
              <li>
                Los eventos <strong className="text-[var(--text-high)]">Entrega próxima (MAGO-505)</strong> y{" "}
                <strong className="text-[var(--text-high)]">Entrega no completada (MAGO-511)</strong> permanecerán
                restringidos por cliente.
              </li>
              <li>
                El cambio aplica <strong className="text-[var(--text-high)]">únicamente a {country.name}</strong>: Brasil y
                Chile conservan su configuración actual sin modificaciones.
              </li>
            </ul>
          </div>

          {/* Garantía MAGO-678 */}
          <div className="flex items-start gap-2.5 p-3 rounded-[var(--radius-lg)] bg-[var(--info-background)] border border-[var(--palette-light-blue-200)] text-[12px] leading-[17px] text-[var(--palette-light-blue-900)]">
            <ShieldAlert size={15} className="shrink-0 mt-0.5 text-[var(--info-text)]" />
            <span>
              Este cambio no modifica el remitente de paquetes domésticos (<strong>MAGO-678</strong>) ni bloquea el
              despacho de rutas ante fallos de entrega del mensaje.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-[var(--surface-paper)] border-t border-[var(--surface-tertiary)]">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 px-4 rounded-[var(--radius-buttons)] border border-[var(--border-default)] bg-[var(--surface-paper)] hover:bg-[var(--surface-secondary)] hover:border-[var(--border-hover-focus)] text-[14px] font-semibold text-[var(--text-high)] transition-colors go-focus"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-[var(--radius-buttons)] bg-[var(--primary-main)] hover:bg-[var(--primary-800)] text-white text-[14px] font-semibold transition-colors go-focus"
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Confirmar cambio en {country.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
