import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Globe2,
  Lock,
  Navigation,
  Phone,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";

const EVENT_ICON = {
  "MAGO-504": Truck,
  "MAGO-505": Navigation,
  "MAGO-511": AlertTriangle,
};

export default function EventCard({
  event,
  country,
  onRequestScopeChange,
  onToggleActive,
  onOpenDetail,
}) {
  const Icon = EVENT_ICON[event.ticket] || Truck;
  const isAllClients = event.scope === "all";
  const isProtagonist = event.isProtagonist;

  // Estado visual principal según especificación:
  // MAGO-504: Activo (si está encendido y para todos) o Restringido por cliente / Inactivo
  // MAGO-505 y MAGO-511: Restringido por cliente
  const statusBadge = !event.enabled
    ? {
        label: "Inactivo",
        bg: "bg-[var(--surface-secondary)]",
        text: "text-[var(--text-medium)]",
        border: "border-[var(--border-default)]",
        dot: "bg-[var(--text-low)]",
      }
    : isAllClients
      ? {
          label: "Activo",
          bg: "bg-[var(--success-background)]",
          text: "text-[var(--success-text)]",
          border: "border-[var(--success-border)]",
          dot: "bg-[var(--success-text)]",
        }
      : {
          label: "Restringido por cliente",
          bg: "bg-[var(--warning-background)]",
          text: "text-[var(--warning-text)]",
          border: "border-[var(--palette-light-orange-300)]",
          dot: "bg-[var(--warning-text)]",
        };

  return (
    <article
      className={[
        "bg-[var(--surface-paper)] rounded-[var(--radius-outer-surface)] border transition-all",
        isProtagonist
          ? "border-[var(--primary-400)] shadow-[var(--shadow-sm)]"
          : "border-[var(--surface-tertiary)] shadow-[var(--shadow-xs)]",
      ].join(" ")}
    >
      {/* Cabecera de tarjeta */}
      <div className="p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          {/* Izquierda: ícono + título + ticket + descripción */}
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={[
                "w-11 h-11 rounded-[var(--radius-xl)] flex items-center justify-center shrink-0 border",
                isProtagonist && event.enabled && isAllClients
                  ? "bg-[var(--primary-100)] text-[var(--primary-main)] border-[var(--primary-300)]"
                  : "bg-[var(--surface-secondary)] text-[var(--palette-light-neutral-700)] border-[var(--surface-tertiary)]",
              ].join(" ")}
            >
              <Icon size={20} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="m-0 text-[18px] leading-[24px] font-semibold text-[var(--text-high)]">
                  {event.title}
                </h2>
                <span className="inline-flex items-center h-6 px-2.5 rounded-full text-[12px] font-semibold bg-[var(--surface-secondary)] text-[var(--palette-light-neutral-700)] border border-[var(--border-default)] font-mono">
                  {event.ticket}
                </span>

                {/* Estado Badge */}
                <span
                  className={[
                    "inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[12px] font-semibold border",
                    statusBadge.bg,
                    statusBadge.text,
                    statusBadge.border,
                  ].join(" ")}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
                  {statusBadge.label}
                </span>

                {isProtagonist && country.code === "AR" && (
                  <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[12px] font-medium bg-[var(--primary-100)] text-[var(--primary-900)] border border-[var(--primary-300)]">
                    Habilitación masiva AR · MAGO-773
                  </span>
                )}
              </div>

              <p className="mt-1.5 mb-0 text-[14px] leading-[20px] text-[var(--text-medium)]">
                {event.subtitle}
              </p>
            </div>
          </div>

          {/* Derecha: Toggle de estado + Acción detalle */}
          <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
            {isProtagonist ? (
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-[var(--radius-lg)] bg-[var(--surface-secondary)] border border-[var(--surface-tertiary)]">
                <span className="text-[13px] font-medium text-[var(--text-medium)]">
                  Evento {event.enabled ? "activo" : "pausado"}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={event.enabled}
                  aria-label={`Alternar estado de ${event.title}`}
                  onClick={() => onToggleActive(event)}
                  className={[
                    "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors go-focus",
                    event.enabled
                      ? "bg-[var(--primary-main)]"
                      : "bg-[var(--palette-light-neutral-300)]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transition-transform",
                      event.enabled ? "translate-x-5" : "translate-x-0",
                    ].join(" ")}
                  />
                </button>
              </div>
            ) : (
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-lg)] bg-[var(--surface-secondary)] border border-[var(--surface-tertiary)] text-[12px] font-medium text-[var(--text-medium)]"
                title="Este evento permanece restringido por cliente en esta configuración"
              >
                <Lock size={13} aria-hidden="true" />
                <span>Política fija</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => onOpenDetail(event)}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] hover:border-[var(--border-hover-focus)] hover:bg-[var(--surface-secondary)] text-[13px] font-semibold text-[var(--text-high)] transition-colors go-focus"
            >
              <span>Ver detalles y log</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bloque de Alcance de Clientes */}
        <div
          className={[
            "rounded-[var(--radius-xl)] border p-4 flex flex-col md:flex-row md:items-center justify-between gap-4",
            isAllClients
              ? "bg-[var(--primary-100)]/70 border-[var(--primary-300)]"
              : "bg-[var(--surface-secondary)]/70 border-[var(--surface-tertiary)]",
          ].join(" ")}
        >
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div
              className={[
                "w-9 h-9 rounded-[var(--radius-lg)] flex items-center justify-center shrink-0",
                isAllClients
                  ? "bg-[var(--primary-main)] text-white"
                  : "bg-[var(--surface-paper)] border border-[var(--border-default)] text-[var(--palette-light-neutral-700)]",
              ].join(" ")}
            >
              {isAllClients ? <Globe2 size={17} /> : <Users size={17} />}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[12px] font-semibold uppercase tracking-[0.03em] text-[var(--text-medium)]">
                  Alcance de clientes:
                </span>
                <span
                  className={[
                    "inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[13px] font-semibold",
                    isAllClients
                      ? "bg-[var(--primary-200)] text-[var(--primary-900)]"
                      : "bg-[var(--surface-paper)] border border-[var(--border-default)] text-[var(--text-high)]",
                  ].join(" ")}
                >
                  {isAllClients ? "Todos los clientes" : "Solo clientes seleccionados"}
                </span>

                {!isAllClients && (
                  <span className="inline-flex items-center h-6 px-2.5 rounded-full text-[12px] font-semibold bg-[var(--palette-light-purple-100)] text-[var(--palette-light-purple-700)] border border-[var(--palette-light-purple-300)]">
                    {event.selectedClients.length}{" "}
                    {event.selectedClients.length === 1
                      ? "cliente habilitado"
                      : "clientes habilitados"}
                  </span>
                )}
              </div>

              <div className="mt-1 text-[13px] text-[var(--text-medium)]">
                {isAllClients ? (
                  <span>
                    Sin restricción por cliente · Aplica automáticamente a las{" "}
                    <strong className="font-semibold text-[var(--text-high)]">
                      {country.totalClients} cuentas activas
                    </strong>{" "}
                    de {country.name}.
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <span>Cuentas habilitadas:</span>
                    {event.selectedClients.map((client) => (
                      <span
                        key={client.id}
                        className="inline-flex items-center h-5 px-2 rounded-[var(--radius-sm)] bg-[var(--surface-paper)] border border-[var(--border-default)] text-[12px] font-medium text-[var(--text-high)]"
                      >
                        {client.name}
                      </span>
                    ))}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Selector de Alcance para MAGO-504 (cuando country.code === "AR" o editable) */}
          {event.canToggleScope ? (
            <div className="shrink-0 flex flex-col items-start md:items-end gap-1">
              <div
                className="inline-flex items-center p-1 rounded-[var(--radius-lg)] bg-[var(--surface-paper)] border border-[var(--border-default)] shadow-[var(--shadow-xs)]"
                role="group"
                aria-label={`Alcance de clientes para ${event.ticket}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (event.scope !== "selected") onRequestScopeChange(event, "selected");
                  }}
                  className={[
                    "h-8 px-3 rounded-[6px] text-[13px] font-medium transition-all whitespace-nowrap",
                    event.scope === "selected"
                      ? "bg-[var(--palette-light-neutral-1100)] text-white shadow-xs"
                      : "text-[var(--text-medium)] hover:text-[var(--text-high)] hover:bg-[var(--surface-secondary)]",
                  ].join(" ")}
                >
                  Solo clientes seleccionados
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (event.scope !== "all") onRequestScopeChange(event, "all");
                  }}
                  className={[
                    "h-8 px-3 rounded-[6px] text-[13px] font-semibold transition-all whitespace-nowrap",
                    event.scope === "all"
                      ? "bg-[var(--primary-main)] text-white shadow-xs"
                      : "text-[var(--text-medium)] hover:text-[var(--text-high)] hover:bg-[var(--surface-secondary)]",
                  ].join(" ")}
                >
                  Todos los clientes
                </button>
              </div>
              <span className="text-[11px] text-[var(--text-medium)]">
                Requiere confirmación de impacto en {country.name}
              </span>
            </div>
          ) : (
            <div className="shrink-0 text-[12px] text-[var(--text-medium)] flex items-center gap-1.5">
              <Lock size={13} aria-hidden="true" />
              <span>
                {event.isProtagonist
                  ? `Sin cambios en ${country.name}`
                  : "Alcance bloqueado por alcance MAGO-773"}
              </span>
            </div>
          )}
        </div>

        {/* Resumen de reglas fijas (solo lectura) */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-medium)]">
            <ShieldCheck size={14} className="text-[var(--primary-main)]" aria-hidden="true" />
            <span>Reglas operativas fijas (solo lectura):</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {event.fixedRules.map((rule) => (
              <span
                key={rule}
                className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-[var(--surface-secondary)] border border-[var(--surface-tertiary)] text-[12px] font-medium text-[var(--palette-light-neutral-700)]"
              >
                <CheckCircle2
                  size={12}
                  className="text-[var(--primary-main)] shrink-0"
                  aria-hidden="true"
                />
                {rule}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Metadatos al pie */}
      <div className="px-5 sm:px-6 py-3.5 bg-[var(--palette-light-neutral-50)] border-t border-[var(--surface-tertiary)] rounded-b-[var(--radius-outer-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[var(--text-medium)]">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="inline-flex items-center gap-1.5">
            <FileText size={14} className="text-[var(--text-low)]" aria-hidden="true" />
            <span>Plantilla actual:</span>
            <code className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--surface-paper)] border border-[var(--border-default)] text-[12px] font-mono text-[var(--text-high)]">
              {event.templateName}
            </code>
          </div>

          <span className="hidden sm:inline text-[var(--border-default)]">•</span>

          <div className="inline-flex items-center gap-1.5">
            <Phone size={14} className="text-[var(--text-low)]" aria-hidden="true" />
            <span>Remitente actual:</span>
            <strong className="font-medium text-[var(--text-high)]">{event.sender}</strong>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-medium)]">
          <Clock size={13} aria-hidden="true" />
          <span>{event.logs.length} intentos recientes registrados</span>
        </div>
      </div>
    </article>
  );
}
