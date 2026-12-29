import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCheck,
  Clock,
  FileText,
  Globe2,
  MessageSquare,
  Phone,
  ShieldCheck,
  Users,
  X,
  AlertTriangle,
} from "lucide-react";

function renderTemplateText(body, vars, showSample) {
  if (!showSample) {
    // Resalta las variables {{1}}, {{2}}, etc.
    const parts = body.split(/(\{\{\d+\}\})/g);
    return parts.map((part, idx) =>
      /^\{\{\d+\}\}$/.test(part) ? (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.2 rounded bg-[var(--primary-100)] text-[var(--primary-900)] font-mono text-[12px] font-semibold border border-[var(--primary-300)]"
        >
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  }

  let resolved = body;
  Object.entries(vars || {}).forEach(([token, val]) => {
    resolved = resolved.split(token).join(val);
  });
  return resolved;
}

export default function EventDetailDrawer({ event, country, onClose }) {
  const [tab, setTab] = useState("rules"); // "rules" | "logs"
  const [showSample, setShowSample] = useState(true);

  useEffect(() => {
    setTab("rules");
    setShowSample(true);
  }, [event?.id, country?.code]);

  useEffect(() => {
    if (!event) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [event, onClose]);

  if (!event || !country) return null;

  const isAll = event.scope === "all";

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--surface-backdrop)] flex justify-end animate-backdrop"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="w-full max-w-[540px] h-full bg-[var(--surface-paper)] shadow-[var(--shadow-xl)] border-l border-[var(--surface-tertiary)] flex flex-col animate-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del drawer */}
        <div className="px-6 py-5 border-b border-[var(--surface-tertiary)] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center h-6 px-2.5 rounded-full bg-[var(--surface-secondary)] border border-[var(--border-default)] text-[12px] font-mono font-semibold text-[var(--text-high)]">
                {event.ticket}
              </span>
              <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-[var(--surface-secondary)] text-[12px] font-medium text-[var(--text-medium)]">
                <span>{country.flag}</span>
                <span>{country.name}</span>
              </span>
              <span className="text-[11px] font-medium text-[var(--text-medium)] px-2 py-0.5 rounded bg-[var(--palette-light-neutral-100)]">
                Solo lectura
              </span>
            </div>
            <h2
              id="drawer-title"
              className="mt-2 mb-0 text-[20px] leading-[26px] font-semibold text-[var(--text-high)]"
            >
              {event.title}
            </h2>
            <p className="mt-1 mb-0 text-[13px] text-[var(--text-medium)]">
              {event.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-[var(--radius-buttons)] inline-flex items-center justify-center text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors shrink-0 go-focus"
            aria-label="Cerrar panel de detalle"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 pb-3 border-b border-[var(--surface-tertiary)] bg-[var(--palette-light-neutral-50)] flex items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-[var(--radius-lg)] bg-[var(--surface-secondary)] border border-[var(--border-default)] gap-1">
            <button
              type="button"
              onClick={() => setTab("rules")}
              className={[
                "inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] text-[13px] transition-all",
                tab === "rules"
                  ? "bg-[var(--surface-paper)] text-[var(--text-high)] font-semibold shadow-[var(--shadow-xs)] border border-[var(--border-default)]"
                  : "text-[var(--text-medium)] font-medium hover:text-[var(--text-high)]",
              ].join(" ")}
            >
              <ShieldCheck size={14} />
              <span>Reglas técnicas y plantilla</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("logs")}
              className={[
                "inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] text-[13px] transition-all",
                tab === "logs"
                  ? "bg-[var(--surface-paper)] text-[var(--text-high)] font-semibold shadow-[var(--shadow-xs)] border border-[var(--border-default)]"
                  : "text-[var(--text-medium)] font-medium hover:text-[var(--text-high)]",
              ].join(" ")}
            >
              <Clock size={14} />
              <span>Registro de intentos</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold bg-[var(--surface-secondary)] text-[var(--text-high)]">
                {event.logs.length}
              </span>
            </button>
          </div>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {tab === "rules" ? (
            <>
              {/* Resumen de configuración */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--surface-paper)]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.03em] text-[var(--text-medium)]">
                    Alcance vigente
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-[var(--text-high)]">
                    {isAll ? (
                      <>
                        <Globe2 size={15} className="text-[var(--primary-main)]" />
                        <span>Todos los clientes</span>
                      </>
                    ) : (
                      <>
                        <Users size={15} className="text-[var(--warning-text)]" />
                        <span>{event.selectedClients.length} clientes</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--surface-paper)]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.03em] text-[var(--text-medium)]">
                    Estado en {country.name}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-[var(--text-high)]">
                    <span
                      className={[
                        "w-2 h-2 rounded-full",
                        !event.enabled
                          ? "bg-[var(--text-low)]"
                          : isAll
                            ? "bg-[var(--success-text)]"
                            : "bg-[var(--warning-text)]",
                      ].join(" ")}
                    />
                    <span>
                      {!event.enabled
                        ? "Inactivo"
                        : isAll
                          ? "Activo"
                          : "Restringido por cliente"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Reglas técnicas */}
              <section className="flex flex-col gap-3">
                <h3 className="m-0 text-[14px] font-semibold text-[var(--text-high)] flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[var(--primary-main)]" />
                  <span>Reglas técnicas de ejecución (solo lectura)</span>
                </h3>

                <div className="rounded-[var(--radius-xl)] border border-[var(--border-default)] divide-y divide-[var(--surface-tertiary)] overflow-hidden">
                  {event.technicalRules.map((rule) => (
                    <div key={rule.label} className="p-3.5 bg-[var(--surface-paper)]">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[12px] font-medium text-[var(--text-medium)]">
                          {rule.label}
                        </span>
                        <span className="text-[13px] font-semibold text-[var(--text-high)]">
                          {rule.value}
                        </span>
                      </div>
                      <p className="mt-1 mb-0 text-[12px] leading-[17px] text-[var(--text-medium)]">
                        {rule.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Vista previa de plantilla actual */}
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="m-0 text-[14px] font-semibold text-[var(--text-high)] flex items-center gap-2">
                    <MessageSquare size={16} className="text-[var(--primary-main)]" />
                    <span>Vista previa de la plantilla actual</span>
                  </h3>

                  <div className="inline-flex items-center p-0.5 rounded-[var(--radius-md)] bg-[var(--surface-secondary)] border border-[var(--border-default)]">
                    <button
                      type="button"
                      onClick={() => setShowSample(true)}
                      className={[
                        "h-6 px-2 rounded-[4px] text-[11px] font-medium transition-colors",
                        showSample
                          ? "bg-[var(--surface-paper)] text-[var(--text-high)] shadow-xs font-semibold"
                          : "text-[var(--text-medium)]",
                      ].join(" ")}
                    >
                      Ejemplo real
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSample(false)}
                      className={[
                        "h-6 px-2 rounded-[4px] text-[11px] font-medium transition-colors",
                        !showSample
                          ? "bg-[var(--surface-paper)] text-[var(--text-high)] shadow-xs font-semibold"
                          : "text-[var(--text-medium)]",
                      ].join(" ")}
                    >
                      Variables
                    </button>
                  </div>
                </div>

                {/* Simulador WhatsApp limpio (solo lectura) */}
                <div className="rounded-[var(--radius-xl)] border border-[var(--border-default)] overflow-hidden">
                  {/* Barra superior estilo WhatsApp Business */}
                  <div className="px-4 py-2.5 bg-[var(--palette-light-neutral-900)] text-white flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-[var(--primary-600)] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                        Go!
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold truncate flex items-center gap-1">
                          <span>{event.sender.split(" (")[0]}</span>
                          <span
                            className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[var(--primary-600)] text-white"
                            title="Cuenta oficial verificada"
                          >
                            <Check size={9} strokeWidth={3} />
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--palette-light-neutral-300)] truncate">
                          {event.sender}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-[var(--palette-light-neutral-200)]">
                      {event.templateLang}
                    </span>
                  </div>

                  {/* Lienzo burbuja */}
                  <div className="p-4 bg-[#efeae2]">
                    <div className="max-w-[92%] rounded-[12px] rounded-tl-[2px] bg-white px-3.5 py-2.5 shadow-[var(--shadow-xs)] text-[13px] leading-[19px] text-[var(--text-high)] whitespace-pre-line">
                      {renderTemplateText(
                        event.templateBody,
                        event.templateSampleVars,
                        showSample
                      )}
                      <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-[var(--text-low)]">
                        <span>10:34</span>
                        <CheckCheck size={13} className="text-[var(--info-text)]" />
                      </div>
                    </div>
                  </div>

                  {/* Metadatos técnicos de plantilla */}
                  <div className="px-4 py-2.5 bg-[var(--palette-light-neutral-50)] border-t border-[var(--surface-tertiary)] flex items-center justify-between gap-2 flex-wrap text-[12px] text-[var(--text-medium)]">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={13} />
                      ID plantilla: <code className="font-mono text-[var(--text-high)]">{event.templateName}</code>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={13} />
                      Canal: <code className="font-mono text-[var(--text-high)]">{event.senderId}</code>
                    </span>
                  </div>
                </div>
              </section>
            </>
          ) : (
            /* Tab de Log de intentos */
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="m-0 text-[14px] font-semibold text-[var(--text-high)]">
                  Últimos intentos en {country.name}
                </h3>
                <span className="text-[12px] text-[var(--text-medium)]">
                  Auditoría en tiempo real (solo lectura)
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {event.logs.map((log) => {
                  const isFailed = log.status.toLowerCase().includes("fallido");
                  const isDelivered = log.status === "Entregado";
                  return (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--surface-paper)] flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[13px] font-semibold text-[var(--text-high)]">
                            {log.orderCode}
                          </span>
                          <span className="text-[12px] text-[var(--text-medium)]">• {log.client}</span>
                        </div>
                        <span
                          className={[
                            "inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-semibold border",
                            isDelivered
                              ? "bg-[var(--success-background)] text-[var(--success-text)] border-[var(--success-border)]"
                              : isFailed
                                ? "bg-[var(--error-background)] text-[var(--error-text)] border-[var(--palette-light-red-300)]"
                                : "bg-[var(--info-background)] text-[var(--info-text)] border-[var(--palette-light-blue-300)]",
                          ].join(" ")}
                        >
                          {isFailed && <AlertTriangle size={11} />}
                          {log.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--text-medium)] flex-wrap">
                        <span className="font-mono">{log.phone}</span>
                        <span>
                          {log.timestamp} · {log.attempts}{" "}
                          {log.attempts === 1 ? "intento" : "intentos"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 rounded-[var(--radius-lg)] bg-[var(--surface-secondary)] text-[12px] text-[var(--text-medium)] leading-[17px]">
                Los errores de envío quedan registrados para trazabilidad de soporte, pero nunca bloquean el inicio ni la ejecución de la hoja de ruta.
              </div>
            </section>
          )}
        </div>

        {/* Footer del drawer */}
        <div className="px-6 py-4 border-t border-[var(--surface-tertiary)] bg-[var(--surface-paper)] flex items-center justify-between gap-3">
          <span className="text-[12px] text-[var(--text-medium)]">
            Vista de solo lectura · BackOffice Go!
          </span>
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-[var(--radius-buttons)] border border-[var(--border-default)] bg-[var(--surface-paper)] hover:bg-[var(--surface-secondary)] text-[13px] font-semibold text-[var(--text-high)] transition-colors go-focus"
          >
            Cerrar
          </button>
        </div>
      </aside>
    </div>
  );
}
