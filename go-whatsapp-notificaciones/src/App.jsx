import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Globe2,
  Info,
  MessageSquare,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { COUNTRIES, INITIAL_CONFIG_BY_COUNTRY } from "./data/whatsappConfig.js";
import { Sidebar, Topbar } from "./components/Shell.jsx";
import EventCard from "./components/EventCard.jsx";
import ScopeConfirmModal from "./components/ScopeConfirmModal.jsx";
import EventDetailDrawer from "./components/EventDetailDrawer.jsx";

export default function App() {
  const [selectedCountryCode, setSelectedCountryCode] = useState("AR");
  const [configByCountry, setConfigByCountry] = useState(INITIAL_CONFIG_BY_COUNTRY);
  const [pendingScopeChange, setPendingScopeChange] = useState(null); // { event, targetScope }
  const [detailEventId, setDetailEventId] = useState(null);
  const [toast, setToast] = useState(null);

  const selectedCountry = useMemo(
    () => COUNTRIES.find((c) => c.code === selectedCountryCode) || COUNTRIES[0],
    [selectedCountryCode]
  );

  const events = configByCountry[selectedCountryCode] || [];

  const detailEvent = useMemo(
    () => events.find((e) => e.id === detailEventId) || null,
    [events, detailEventId]
  );

  const mago504 = events.find((e) => e.id === "MAGO-504");

  const showToast = (message) => {
    setToast({ id: Date.now(), message });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4500);
  };

  const handleRequestScopeChange = (event, targetScope) => {
    setPendingScopeChange({ event, targetScope });
  };

  const handleConfirmScopeChange = () => {
    if (!pendingScopeChange) return;
    const { event, targetScope } = pendingScopeChange;

    setConfigByCountry((prev) => ({
      ...prev,
      [selectedCountryCode]: prev[selectedCountryCode].map((ev) =>
        ev.id === event.id ? { ...ev, scope: targetScope } : ev
      ),
    }));

    const scopeLabel =
      targetScope === "all" ? "Todos los clientes" : "Solo clientes seleccionados";
    showToast(
      `${event.ticket} en ${selectedCountry.name} actualizado a "${scopeLabel}". Los demás países y MAGO-678 no fueron modificados.`
    );
    setPendingScopeChange(null);
  };

  const handleToggleActive = (event) => {
    const nextEnabled = !event.enabled;
    setConfigByCountry((prev) => ({
      ...prev,
      [selectedCountryCode]: prev[selectedCountryCode].map((ev) =>
        ev.id === event.id ? { ...ev, enabled: nextEnabled } : ev
      ),
    }));
    showToast(
      `${event.ticket} (${event.title}) en ${selectedCountry.name} ${
        nextEnabled ? "activado" : "pausado"
      }.`
    );
  };

  const handleSelectCountry = (code) => {
    setSelectedCountryCode(code);
    setPendingScopeChange(null);
    setDetailEventId(null);
  };

  return (
    <div className="flex min-h-screen bg-[var(--surface-secondary)] text-[var(--text-high)]">
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <Topbar selectedCountryName={`${selectedCountry.flag} ${selectedCountry.name}`} />

        <main className="w-full max-w-[var(--viewport-max-width)] mx-auto px-4 sm:px-8 lg:px-14 py-8 flex flex-col gap-6 flex-1">
          {/* Cabecera y Selector de País */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--primary-main)] mb-1">
                <MessageSquare size={14} aria-hidden="true" />
                <span>Configuración por país · Canal WhatsApp</span>
              </div>
              <h1 className="m-0 text-[26px] sm:text-[32px] leading-[1.2] font-medium text-[var(--text-high)]">
                Notificaciones de WhatsApp
              </h1>
              <p className="mt-1.5 mb-0 text-[14px] text-[var(--text-medium)] max-w-[680px]">
                Visualiza y gestiona qué eventos de notificación están habilitados por país y si aplican a todos los clientes o solo a cuentas seleccionadas.
              </p>
            </div>

            {/* Selector de País */}
            <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
              <span className="text-[12px] font-medium text-[var(--text-medium)]">
                Operación / País seleccionado
              </span>
              <div
                className="inline-flex items-center p-1 rounded-[var(--radius-xl)] bg-[var(--surface-paper)] border border-[var(--border-default)] shadow-[var(--shadow-xs)] gap-1"
                role="tablist"
                aria-label="Selector de país"
              >
                {COUNTRIES.map((country) => {
                  const isActive = country.code === selectedCountryCode;
                  const country504 = (configByCountry[country.code] || []).find(
                    (e) => e.id === "MAGO-504"
                  );
                  const isAll = country504?.scope === "all";
                  return (
                    <button
                      key={country.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectCountry(country.code)}
                      className={[
                        "inline-flex items-center gap-2 h-9 px-3.5 rounded-[var(--radius-lg)] text-[13px] transition-all whitespace-nowrap go-focus",
                        isActive
                          ? "bg-[var(--palette-light-neutral-1100)] text-white font-semibold shadow-xs"
                          : "text-[var(--text-medium)] font-medium hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)]",
                      ].join(" ")}
                    >
                      <span aria-hidden="true">{country.flag}</span>
                      <span>{country.name}</span>
                      <span
                        className={[
                          "w-2 h-2 rounded-full",
                          isAll ? "bg-[var(--primary-500)]" : "bg-[var(--palette-light-orange-400)]",
                        ].join(" ")}
                        title={isAll ? "MAGO-504: Todos los clientes" : "MAGO-504: Restringido por cliente"}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resumen rápido del país seleccionado (estilo KPI Go!) */}
          <section
            aria-label={`Resumen operativo de ${selectedCountry.name}`}
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            <div className="bg-[var(--surface-paper)] border border-[var(--border-default)] rounded-[var(--radius-xl)] px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[12px] text-[var(--text-medium)]">
                  Cobertura Salida a recorrido (MAGO-504)
                </div>
                <div className="mt-0.5 text-[16px] font-semibold text-[var(--text-high)] truncate">
                  {mago504?.scope === "all"
                    ? `Todos los clientes (${selectedCountry.totalClients})`
                    : `Restringido (${mago504?.selectedClients.length || 0} de ${selectedCountry.totalClients})`}
                </div>
              </div>
              <div
                className={[
                  "w-10 h-10 rounded-[var(--radius-lg)] border flex items-center justify-center shrink-0",
                  mago504?.scope === "all"
                    ? "bg-[var(--primary-100)] border-[var(--primary-300)] text-[var(--primary-main)]"
                    : "bg-[var(--surface-secondary)] border-[var(--border-default)] text-[var(--palette-light-neutral-700)]",
                ].join(" ")}
              >
                <Globe2 size={18} />
              </div>
            </div>

            <div className="bg-[var(--surface-paper)] border border-[var(--border-default)] rounded-[var(--radius-xl)] px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[12px] text-[var(--text-medium)]">
                  Normalización telefónica activa
                </div>
                <div className="mt-0.5 text-[16px] font-semibold text-[var(--text-high)] truncate">
                  {selectedCountry.phoneFormat}
                </div>
              </div>
              <div className="w-10 h-10 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-paper)] text-[var(--palette-light-neutral-700)] flex items-center justify-center shrink-0">
                <Phone size={18} />
              </div>
            </div>

            <div className="bg-[var(--surface-paper)] border border-[var(--border-default)] rounded-[var(--radius-xl)] px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[12px] text-[var(--text-medium)]">
                  Última actualización ({selectedCountry.code})
                </div>
                <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-high)] truncate">
                  {selectedCountry.lastUpdated}
                </div>
              </div>
              <div className="w-10 h-10 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-paper)] text-[var(--palette-light-neutral-700)] flex items-center justify-center shrink-0">
                <ShieldCheck size={18} />
              </div>
            </div>
          </section>

          {/* Nota informativa de alcance */}
          <div
            role="note"
            className="flex items-start gap-3 px-4 py-3.5 rounded-[var(--radius-xl)] bg-[var(--info-background)] border border-[var(--palette-light-blue-200)] text-[13px] leading-[19px] text-[var(--palette-light-blue-900)]"
          >
            <Info
              size={18}
              className="text-[var(--info-text)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <strong className="font-semibold text-[var(--palette-light-blue-1000)]">
                Alcance independiente por país:
              </strong>{" "}
              Los cambios realizados en{" "}
              <strong className="font-semibold">Salida a recorrido (MAGO-504)</strong> aplican
              únicamente a{" "}
              <strong className="font-semibold">
                {selectedCountry.flag} {selectedCountry.name}
              </strong>
              , no alteran la configuración de otros países ni modifican el remitente de paquetes
              domésticos (<code className="font-mono font-semibold">MAGO-678</code>).
            </div>
          </div>

          {/* Listado de Tarjetas de Eventos */}
          <section aria-label="Eventos de WhatsApp configurados" className="flex flex-col gap-4">
            {events.map((event) => (
              <EventCard
                key={`${selectedCountryCode}-${event.id}`}
                event={event}
                country={selectedCountry}
                onRequestScopeChange={handleRequestScopeChange}
                onToggleActive={handleToggleActive}
                onOpenDetail={(ev) => setDetailEventId(ev.id)}
              />
            ))}
          </section>
        </main>
      </div>

      {/* Toast de confirmación */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-[440px] flex items-start gap-2.5 px-4 py-3 rounded-[var(--radius-xl)] bg-[var(--palette-light-neutral-1100)] text-white shadow-[var(--shadow-lg)] border border-[var(--palette-light-neutral-800)] animate-modal"
        >
          <CheckCircle2
            size={18}
            className="text-[var(--primary-500)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span className="text-[13px] leading-[18px]">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-[var(--palette-light-neutral-400)] hover:text-white ml-1 shrink-0"
            aria-label="Cerrar aviso"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Modal de confirmación de cambio de alcance en MAGO-504 */}
      <ScopeConfirmModal
        open={!!pendingScopeChange}
        event={pendingScopeChange?.event}
        targetScope={pendingScopeChange?.targetScope}
        country={selectedCountry}
        onCancel={() => setPendingScopeChange(null)}
        onConfirm={handleConfirmScopeChange}
      />

      {/* Drawer lateral de detalle de reglas y log */}
      <EventDetailDrawer
        event={detailEvent}
        country={selectedCountry}
        onClose={() => setDetailEventId(null)}
      />
    </div>
  );
}
