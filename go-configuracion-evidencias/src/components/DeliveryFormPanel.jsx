import React, { useMemo, useState } from "react";
import { Plus, Settings, Trash2 } from "lucide-react";
import Switch from "./Switch.jsx";
import {
  MAX_DELIVERY_PHOTOS,
  MODULE_SUBTABS,
  formatClientListText,
  summarizeClientRules,
} from "../data/configData.js";

export default function DeliveryFormPanel({
  activeSubTab,
  onSelectSubTab,
  config,
  onToggleDeliveryField,
  onTogglePhotoEnabled,
  onDeletePhoto,
  onOpenAddPhoto,
  onOpenEditPhoto,
  onToggleNotDeliveredField,
  onToggleTaxesField,
  onTogglePlanningField,
}) {
  const { delivery, photos, notDelivered, taxesAndFees, planning } = config;
  const maxPhotosReached = photos.length >= MAX_DELIVERY_PHOTOS;

  // "all" | "required" | "optional"
  const [requirementFilter, setRequirementFilter] = useState("all");

  const photoCounts = useMemo(() => {
    let withRequired = 0;
    let onlyOptional = 0;

    for (const p of photos) {
      const vals = Object.values(p.clientRules || {});
      if (vals.includes("required")) withRequired += 1;
      else if (vals.length > 0) onlyOptional += 1;
    }

    return { total: photos.length, withRequired, onlyOptional };
  }, [photos]);

  const visiblePhotos = useMemo(() => {
    return photos.filter((photo) => {
      const vals = Object.values(photo.clientRules || {});
      if (requirementFilter === "required") return vals.includes("required");
      if (requirementFilter === "optional") {
        return vals.length > 0 && !vals.includes("required");
      }
      return true;
    });
  }, [photos, requirementFilter]);

  return (
    <div className="bg-[var(--surface-paper)] rounded-[8px] p-4 sm:p-[24px] flex flex-col md:flex-row items-start gap-5 md:gap-0 w-full">
      {/* Vertical Sub-Tabs */}
      <nav
        aria-label="Subsecciones de módulos"
        className="w-full md:w-[200px] shrink-0 flex flex-row md:flex-col overflow-x-auto"
      >
        {MODULE_SUBTABS.map((tab) => {
          const isActive = tab.id === activeSubTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectSubTab(tab.id)}
              className={[
                "h-[44px] px-[12px] flex items-center text-left text-[14px] leading-[18px] transition-colors whitespace-nowrap md:whitespace-normal",
                "border-b-2 md:border-b-0 md:border-l",
                isActive
                  ? "border-[var(--text-medium)] md:border-l-2 font-semibold text-[var(--text-high)]"
                  : "border-[var(--border-default)] font-medium text-[var(--text-medium)] hover:text-[var(--text-high)]",
              ].join(" ")}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col gap-[24px] w-full">
        {activeSubTab === "formulario-entrega" ? (
          <>
            {/* Section Title */}
            <div className="flex flex-col gap-[4px]">
              <h2 className="m-0 text-[18px] leading-[22px] font-semibold text-[var(--text-high)]">
                Formulario de entrega
              </h2>
              <p className="m-0 text-[14px] leading-[18px] text-[var(--text-medium)]">
                Configuraciones parametrizadas dentro de este módulo.
              </p>
            </div>

            {/* Card 1: Entrega */}
            <section
              aria-label="Entrega"
              className="border border-[var(--border-default)] rounded-[8px] overflow-hidden w-full"
            >
              <div className="border-b border-[var(--border-default)] h-[52px] px-[16px] flex items-center">
                <h3 className="m-0 text-[16px] leading-[20px] font-semibold text-[var(--text-high)]">
                  Entrega
                </h3>
              </div>

              <SettingRow
                title="Documento de identificación del receptor (ID)"
                description="Define si es obligatorio solicitar identificación al receptor."
                checked={delivery.idReceptor}
                onChange={(val) => onToggleDeliveryField("idReceptor", val)}
              />

              <SettingRow
                title="Nota de entrega obligatoria en “Otros”"
                description='Exige una nota de texto cuando el cartero elige "Otros" en Persona que recibe.'
                checked={delivery.notaOtros}
                onChange={(val) => onToggleDeliveryField("notaOtros", val)}
              />

              <SettingRow
                title="Código de verificación (OTP / pickup code)"
                description="Exige que el conductor solicite al receptor un código de verificación para confirmar la entrega."
                checked={delivery.otpCode}
                onChange={(val) => onToggleDeliveryField("otpCode", val)}
              />

              {/* Fotos de entrega (expandable parent row) */}
              <div className="border-b border-[var(--border-default)] p-[16px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
                <div className="flex flex-col gap-[4px] flex-1 min-w-0">
                  <div className="flex items-center gap-[8px] flex-wrap">
                    <span className="text-[14px] leading-[18px] font-semibold text-[var(--text-high)]">
                      Fotos de entrega
                    </span>
                    <span className="inline-flex items-center justify-center h-[24px] min-w-[24px] px-[8px] rounded-full bg-[var(--surface-secondary)] text-[14px] leading-[18px] font-medium text-[var(--text-medium)]">
                      {photos.length}/{MAX_DELIVERY_PHOTOS}
                    </span>
                  </div>
                  <p className="m-0 text-[14px] leading-[18px] text-[var(--text-medium)]">
                    Exige evidencia fotográfica para confirmar la entrega. Elige qué fotos debe tomar el conductor.
                  </p>
                </div>

                <div className="flex items-center gap-[8px] shrink-0 self-end sm:self-center">
                  {delivery.fotosEntregaEnabled && (
                    <button
                      type="button"
                      disabled={maxPhotosReached}
                      onClick={onOpenAddPhoto}
                      title={
                        maxPhotosReached
                          ? "Límite máximo de 6 tipos de foto alcanzado"
                          : "Agregar tipo de foto de entrega"
                      }
                      className="go-focus h-[36px] px-[16px] rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] hover:bg-[var(--surface-secondary)] disabled:opacity-50 disabled:cursor-not-allowed text-[14px] leading-[18px] font-semibold text-[var(--text-high)] inline-flex items-center gap-[6px] transition-colors"
                    >
                      <Plus size={16} aria-hidden="true" />
                      <span>Agregar</span>
                    </button>
                  )}

                  <Switch
                    checked={delivery.fotosEntregaEnabled}
                    onChange={(val) =>
                      onToggleDeliveryField("fotosEntregaEnabled", val)
                    }
                    ariaLabel="Fotos de entrega"
                  />
                </div>
              </div>

              {/* Nested Filter Bar + Photo Types */}
              {delivery.fotosEntregaEnabled && (
                <>
                  {/* Filter bar to inspect required vs optional evidences */}
                  <div className="bg-[var(--surface-secondary)] border-b border-[var(--border-default)] pl-[24px] sm:pl-[32px] pr-[16px] py-[10px] flex flex-wrap items-center gap-[6px]">
                    <div
                      className="inline-flex items-center gap-[6px] flex-wrap"
                      role="group"
                      aria-label="Filtrar evidencias por obligatoriedad"
                    >
                      {[
                        { id: "all", label: `Todas (${photoCounts.total})` },
                        {
                          id: "required",
                          label: `Obligatorias (${photoCounts.withRequired})`,
                        },
                        {
                          id: "optional",
                          label: `Opcionales (${photoCounts.onlyOptional})`,
                        },
                      ].map((f) => {
                        const active = requirementFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setRequirementFilter(f.id)}
                            className={[
                              "h-[28px] px-[10px] rounded-full text-[12px] leading-[16px] transition-colors border",
                              active
                                ? "bg-[var(--palette-light-neutral-800,#202831)] border-[var(--palette-light-neutral-800,#202831)] text-white font-semibold"
                                : "bg-white border-[var(--border-default)] text-[var(--text-medium)] font-medium hover:text-[var(--text-high)]",
                            ].join(" ")}
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {visiblePhotos.length === 0 ? (
                    <div className="bg-[var(--surface-secondary)] border-b border-[var(--border-default)] pl-[24px] sm:pl-[32px] pr-[16px] py-[20px] flex items-center justify-between gap-[12px] flex-wrap">
                      <span className="text-[13px] text-[var(--text-medium)]">
                        No hay evidencias que coincidan con el filtro seleccionado.
                      </span>
                      <button
                        type="button"
                        onClick={() => setRequirementFilter("all")}
                        className="text-[13px] font-semibold text-[var(--primary-main)] hover:underline"
                      >
                        Ver todas
                      </button>
                    </div>
                  ) : (
                    visiblePhotos.map((photo) => {
                      const summary = summarizeClientRules(photo.clientRules);

                      return (
                        <div
                          key={photo.id}
                          className="bg-[var(--surface-secondary)] border-b border-[var(--border-default)] pl-[24px] sm:pl-[32px] pr-[16px] py-[16px] flex items-start sm:items-center justify-between gap-[12px]"
                        >
                          <div className="flex flex-col gap-[6px] flex-1 min-w-0">
                            <div className="flex items-center gap-[8px] flex-wrap">
                              <span className="text-[14px] leading-[18px] font-semibold text-[var(--text-high)]">
                                {photo.title}
                              </span>
                              {photo.builtIn && !photo.enabled && (
                                <span className="inline-flex items-center px-[7px] py-[1px] rounded-full bg-[var(--surface-tertiary)] text-[11px] font-medium text-[var(--text-medium)]">
                                  Inactiva
                                </span>
                              )}
                            </div>

                            <div className="text-[14px] leading-[18px] text-[var(--text-medium)]">
                              {photo.description}
                            </div>

                            {/* Clear breakdown of Obligatoria vs Opcional clients */}
                            <div
                              className={[
                                "flex flex-wrap items-center gap-[6px] pt-[2px]",
                                photo.builtIn && !photo.enabled
                                  ? "opacity-55"
                                  : "",
                              ].join(" ")}
                            >
                              {summary.requiredClients.length > 0 && (
                                <span className="inline-flex items-center gap-[5px] px-[8px] py-[2px] rounded-full bg-[var(--warning-background)] border border-[var(--palette-light-orange-300)] text-[12px] leading-[16px] font-medium text-[var(--warning-text)]">
                                  <span
                                    className="w-[6px] h-[6px] rounded-full bg-[var(--warning-text)]"
                                    aria-hidden="true"
                                  />
                                  <span>Obligatoria:</span>
                                  <strong className="font-semibold text-[var(--text-high)]">
                                    {formatClientListText(
                                      summary.requiredClients,
                                      summary.isAllClients
                                    )}
                                  </strong>
                                </span>
                              )}

                              {summary.optionalClients.length > 0 && (
                                <span className="inline-flex items-center gap-[5px] px-[8px] py-[2px] rounded-full bg-white border border-[var(--border-default)] text-[12px] leading-[16px] font-medium text-[var(--text-medium)]">
                                  <span
                                    className="w-[6px] h-[6px] rounded-full bg-[var(--text-low)]"
                                    aria-hidden="true"
                                  />
                                  <span>Opcional:</span>
                                  <span className="font-medium text-[var(--text-high)]">
                                    {formatClientListText(
                                      summary.optionalClients,
                                      summary.isAllClients
                                    )}
                                  </span>
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-[8px] shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenEditPhoto(photo)}
                              aria-label={`Configurar ${photo.title}`}
                              title={`Configurar ${photo.title}`}
                              className="go-focus w-[36px] h-[36px] rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] hover:bg-[var(--surface-tertiary)] text-[var(--text-high)] inline-flex items-center justify-center transition-colors"
                            >
                              <Settings size={18} />
                            </button>

                            {photo.builtIn ? (
                              <Switch
                                checked={photo.enabled}
                                onChange={(val) =>
                                  onTogglePhotoEnabled(photo.id, val)
                                }
                                ariaLabel={`Activar ${photo.title}`}
                              />
                            ) : (
                              <div className="w-[40px] flex items-center justify-end">
                                <button
                                  type="button"
                                  onClick={() => onDeletePhoto(photo.id)}
                                  aria-label={`Eliminar ${photo.title}`}
                                  title={`Eliminar ${photo.title}`}
                                  className="go-focus w-[36px] h-[36px] rounded-[var(--radius-buttons)] bg-[var(--surface-paper)] border border-[var(--border-default)] hover:bg-[var(--error-background)] hover:border-[var(--error-border)] hover:text-[var(--error-text)] text-[var(--text-high)] inline-flex items-center justify-center transition-colors"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </>
              )}

              <SettingRow
                title="Firma digital del receptor"
                description="Foto se piden fotos puntuales y firma se pide firma digital en pantalla."
                checked={delivery.firmaDigital}
                onChange={(val) => onToggleDeliveryField("firmaDigital", val)}
                isLast
              />
            </section>

            {/* Card 2: No entregado */}
            <section
              aria-label="No entregado"
              className="border border-[var(--border-default)] rounded-[8px] overflow-hidden w-full"
            >
              <div className="border-b border-[var(--border-default)] h-[72px] px-[16px] flex items-center">
                <h3 className="m-0 text-[18px] leading-[22px] font-semibold text-[var(--text-high)]">
                  No entregado
                </h3>
              </div>

              <SettingRow
                title="Motivo"
                description="Muestra el campo de motivo cuando el pedido no se pudo entregar."
                checked={notDelivered.motivo}
                onChange={(val) => onToggleNotDeliveredField("motivo", val)}
              />

              <SettingRow
                title="Detalle"
                description="Muestra el campo de detalle adicional sobre el motivo."
                checked={notDelivered.detalle}
                onChange={(val) => onToggleNotDeliveredField("detalle", val)}
              />

              <SettingRow
                title="POD no entregado"
                description="Qué fotos se exigen específicamente en un evento de no entrega."
                checked={notDelivered.podNoEntregado}
                onChange={(val) =>
                  onToggleNotDeliveredField("podNoEntregado", val)
                }
                isLast
              />
            </section>

            {/* Card 3: Impuestos y tasas */}
            <section
              aria-label="Impuestos y tasas"
              className="border border-[var(--border-default)] rounded-[8px] overflow-hidden w-full"
            >
              <div className="border-b border-[var(--border-default)] h-[72px] px-[16px] flex items-center justify-between gap-[12px]">
                <h3 className="m-0 text-[18px] leading-[22px] font-semibold text-[var(--text-high)]">
                  Impuestos y tasas
                </h3>
                <Switch
                  checked={taxesAndFees.enabled}
                  onChange={(val) => onToggleTaxesField("enabled", val)}
                  ariaLabel="Impuestos y tasas"
                />
              </div>

              <SettingRow
                title="Efectivo"
                description="Habilita efectivo como método de pago."
                checked={taxesAndFees.efectivo}
                disabled={!taxesAndFees.enabled}
                onChange={(val) => onToggleTaxesField("efectivo", val)}
              />

              <SettingRow
                title="Tarjeta"
                description="Habilita tarjeta como método de pago."
                checked={taxesAndFees.tarjeta}
                disabled={!taxesAndFees.enabled}
                onChange={(val) => onToggleTaxesField("tarjeta", val)}
              />

              <SettingRow
                title="Simpe"
                description="Habilita Simpe como método de pago."
                checked={taxesAndFees.simpe}
                disabled={!taxesAndFees.enabled}
                onChange={(val) => onToggleTaxesField("simpe", val)}
              />

              <SettingRow
                title="Comprobante de pago obligatorio"
                description="Exige comprobante de pago al confirmar la entrega (payment_receipt_required)."
                checked={taxesAndFees.comprobantePago}
                disabled={!taxesAndFees.enabled}
                onChange={(val) => onToggleTaxesField("comprobantePago", val)}
                isLast
              />
            </section>
          </>
        ) : (
          /* Planificación sub-tab */
          <>
            <div className="flex flex-col gap-[4px]">
              <h2 className="m-0 text-[18px] leading-[22px] font-semibold text-[var(--text-high)]">
                Planificación
              </h2>
              <p className="m-0 text-[14px] leading-[18px] text-[var(--text-medium)]">
                Parámetros de asignación de rutas, ventanas horarias y capacidad operativa.
              </p>
            </div>

            <section
              aria-label="Reglas de planificación"
              className="border border-[var(--border-default)] rounded-[8px] overflow-hidden w-full"
            >
              <div className="border-b border-[var(--border-default)] h-[52px] px-[16px] flex items-center">
                <h3 className="m-0 text-[16px] leading-[20px] font-semibold text-[var(--text-high)]">
                  Optimización de rutas
                </h3>
              </div>

              <SettingRow
                title="Asignación automática por zonas"
                description="Asigna pedidos automáticamente según las zonas configuradas para cada flota."
                checked={planning.autoAssignZones}
                onChange={(val) => onTogglePlanningField("autoAssignZones", val)}
              />

              <SettingRow
                title="Alertas de capacidad"
                description="Notifica cuando una ruta supera el volumen o peso máximo definido."
                checked={planning.capacityAlerts}
                onChange={(val) => onTogglePlanningField("capacityAlerts", val)}
              />

              <SettingRow
                title="Respetar ventanas horarias"
                description="Prioriza franjas de entrega comprometidas con el cliente al secuenciar paradas."
                checked={planning.respectTimeWindows}
                onChange={(val) =>
                  onTogglePlanningField("respectTimeWindows", val)
                }
              />

              <SettingRow
                title="Permitir reordenamiento al conductor"
                description="Habilita que el conductor modifique el orden sugerido de paradas desde la app."
                checked={planning.allowDriverResequence}
                onChange={(val) =>
                  onTogglePlanningField("allowDriverResequence", val)
                }
                isLast
              />
            </section>
          </>
        )}
      </div>
    </div>
  );
}

function SettingRow({
  title,
  description,
  checked,
  onChange,
  disabled = false,
  isLast = false,
}) {
  return (
    <div
      className={[
        "p-[16px] min-h-[72px] flex items-center justify-between gap-[12px] transition-opacity",
        !isLast ? "border-b border-[var(--border-default)]" : "",
        disabled ? "opacity-50" : "",
      ].join(" ")}
    >
      <div className="flex flex-col gap-[4px] flex-1 min-w-0">
        <div className="text-[14px] leading-[18px] font-semibold text-[var(--text-high)]">
          {title}
        </div>
        <div className="text-[14px] leading-[18px] text-[var(--text-medium)]">
          {description}
        </div>
      </div>

      <Switch
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        ariaLabel={title}
      />
    </div>
  );
}
