import React from "react";

export default function ManifestsPanel({
  manifestsProgress,
  selectedManifestId,
  onSelectManifest,
}) {
  return (
    <aside
      className="w-full lg:w-[272px] min-[1400px]:w-[344px] shrink-0 bg-[var(--surface-paper)] rounded-[var(--radius-outer-surface)] p-[16px] flex flex-col gap-[16px]"
      aria-label="Progreso de manifiestos"
    >
      {manifestsProgress.map((manifest) => {
        const isSelected = selectedManifestId === manifest.id;
        return (
          <button
            key={manifest.id}
            type="button"
            onClick={() =>
              onSelectManifest(isSelected ? null : manifest.id)
            }
            className={[
              "w-full text-left bg-[var(--surface-paper)] border rounded-[16px] p-[16px] flex flex-col gap-[8px] transition-colors",
              isSelected
                ? "border-[var(--primary-main)] bg-[var(--primary-100)]/40"
                : "border-[var(--border-default)] hover:border-[var(--border-hover-focus)]",
            ].join(" ")}
          >
            <div className="text-[16px] leading-[20px] font-bold text-[var(--text-high)]">
              {manifest.id}
            </div>
            <div className="text-[12px] leading-[16px] text-[var(--text-medium)]">
              Prealertado en {manifest.prealertedAt}
            </div>

            <div className="flex flex-col gap-[8px] w-full pt-[2px]">
              <div className="flex items-center gap-[6px] w-full">
                <span className="text-[20px] min-[1400px]:text-[24px] leading-[28px] font-semibold text-[var(--text-high)]">
                  {manifest.completed}
                </span>
                <span className="flex-1 text-[15px] min-[1400px]:text-[18px] leading-[22px] font-normal text-[var(--text-medium)] whitespace-nowrap">
                  de {manifest.total}
                </span>
                <span className="h-[24px] px-[8px] rounded-full bg-[var(--primary-100)] text-[var(--primary-main)] text-[12px] min-[1400px]:text-[14px] leading-[18px] font-medium inline-flex items-center justify-center whitespace-nowrap">
                  {manifest.pct}% completado
                </span>
              </div>

              <div className="w-full h-[8px] rounded-full bg-[var(--surface-tertiary)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--primary-main)] transition-all duration-300"
                  style={{
                    width: manifest.pct > 0 ? `${manifest.pct}%` : "8px",
                  }}
                />
              </div>
            </div>
          </button>
        );
      })}
    </aside>
  );
}
