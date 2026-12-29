import React from "react";
import { AlertCircle, Search } from "lucide-react";
import waitingBoxesSvg from "../assets/waiting-boxes.svg";
import stateSuccessSvg from "../assets/state-success.svg";
import stateWarningSvg from "../assets/state-warning.svg";

export default function ScanSection({
  inputValue,
  onInputChange,
  onScan,
  scanResult,
  inputRef,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onScan(inputValue.trim());
  };

  return (
    <section
      className="flex flex-col lg:flex-row gap-[24px] items-stretch w-full"
      aria-label="Escaneo de contenedores y macrocontenedores"
    >
      {/* Tarjeta izquierda: input de escaneo */}
      <div className="flex-1 min-w-0 bg-[var(--surface-paper)] border border-dashed border-[var(--border-default)] rounded-[var(--radius-outer-surface)] px-[24px] py-[24px] min-h-[166px] flex flex-col items-center justify-center gap-[20px]">
        <div className="flex flex-col gap-[8px] text-center w-full">
          <h2 className="m-0 text-[20px] leading-[24px] font-medium text-[var(--text-high)]">
            Escanear contenedores
          </h2>
          <p className="m-0 text-[14px] leading-[18px] font-normal text-[var(--text-medium)]">
            Escanea el código de barras o ingresa el tracking manualmente
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-[12px] w-full max-w-[409px]"
        >
          <div className="relative flex-1 min-w-0">
            {!inputValue && (
              <Search
                size={20}
                className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--text-low)] pointer-events-none"
                aria-hidden="true"
              />
            )}
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="Ingresa el nº de seguimiento..."
              aria-label="Ingresa el número de seguimiento"
              className={[
                "go-focus w-full h-[44px] pr-[12px] rounded-[var(--radius-inputs)] bg-[var(--surface-paper)] border border-[var(--border-default)] text-[16px] leading-[20px] text-[var(--text-high)] placeholder:text-[var(--text-low)]",
                !inputValue ? "pl-[40px]" : "pl-[12px]",
              ].join(" ")}
            />
          </div>

          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="h-[44px] min-w-[96px] px-[18px] py-[12px] rounded-[var(--radius-buttons)] bg-[var(--primary-main)] hover:bg-[var(--primary-800)] disabled:opacity-55 disabled:cursor-not-allowed text-white text-[16px] font-semibold leading-[20px] shadow-[0px_3px_3px_rgba(148,163,184,0.15)] transition-colors shrink-0 inline-flex items-center justify-center"
          >
            Escanear
          </button>
        </form>
      </div>

      {/* Tarjeta derecha: resultado del escaneo */}
      <ScanResultCard scanResult={scanResult} />
    </section>
  );
}

function ScanResultCard({ scanResult }) {
  if (!scanResult || scanResult.status === "waiting") {
    return (
      <div className="w-full lg:w-[272px] min-[1400px]:w-[345px] shrink-0 h-[166px] bg-[var(--palette-light-neutral-200)] rounded-[var(--radius-outer-surface)] px-[20px] min-[1400px]:px-[24px] py-[16px] flex items-center justify-between overflow-hidden relative">
        <div className="flex flex-col gap-[6px] items-start z-10">
          <span className="text-[20px] leading-[24px] font-semibold text-[var(--text-medium)]">
            En espera
          </span>
          <span className="inline-flex items-center justify-center px-[12px] py-[5px] rounded-full bg-[var(--text-medium)] text-white text-[14px] leading-[18px] font-medium whitespace-nowrap">
            Escanea para empezar
          </span>
        </div>

        <div className="h-[134px] w-[128px] shrink-0 self-end -mr-[24px] -mb-[16px] pointer-events-none select-none flex items-end justify-end">
          <img
            src={waitingBoxesSvg}
            alt=""
            className="w-[128px] h-[124px] block"
          />
        </div>
      </div>
    );
  }

  if (scanResult.status === "success") {
    return (
      <div
        className="w-full lg:w-[272px] min-[1400px]:w-[345px] shrink-0 h-[166px] bg-[var(--primary-200)] rounded-[var(--radius-outer-surface)] px-[20px] min-[1400px]:px-[24px] py-[16px] flex flex-col gap-[8px] items-center justify-center text-center animate-modal"
        role="status"
        aria-live="polite"
      >
        <img
          src={stateSuccessSvg}
          alt=""
          className="w-[61px] h-[56px] shrink-0"
        />
        <div className="flex flex-col gap-[6px] items-center justify-center w-full">
          <p className="m-0 text-[16px] min-[1400px]:text-[19px] leading-[24px] font-semibold text-[var(--primary-900)] whitespace-nowrap">
            {scanResult.code}
          </p>
          <span className="inline-flex items-center justify-center px-[12px] py-[5px] rounded-full bg-[var(--primary-900)] text-white text-[14px] leading-[18px] font-medium whitespace-nowrap">
            Confirmado con éxito
          </span>
        </div>
      </div>
    );
  }

  if (scanResult.status === "already_confirmed") {
    return (
      <div
        className="w-full lg:w-[272px] min-[1400px]:w-[345px] shrink-0 h-[166px] bg-[#ffefd3] rounded-[var(--radius-outer-surface)] px-[20px] min-[1400px]:px-[24px] py-[16px] flex flex-col gap-[8px] items-center justify-center text-center animate-modal"
        role="status"
        aria-live="polite"
      >
        <img
          src={stateWarningSvg}
          alt=""
          className="w-[61px] h-[56px] shrink-0"
        />
        <div className="flex flex-col gap-[6px] items-center justify-center w-full">
          <p className="m-0 text-[16px] min-[1400px]:text-[19px] leading-[24px] font-semibold text-[var(--palette-light-orange-900)] whitespace-nowrap">
            {scanResult.code}
          </p>
          <span className="inline-flex items-center justify-center px-[12px] py-[5px] rounded-full bg-[var(--palette-light-orange-900)] text-white text-[14px] leading-[18px] font-medium whitespace-nowrap">
            Ya confirmado
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full lg:w-[272px] min-[1400px]:w-[345px] shrink-0 h-[166px] bg-[var(--error-background)] rounded-[var(--radius-outer-surface)] px-[20px] min-[1400px]:px-[24px] py-[16px] flex flex-col gap-[8px] items-center justify-center text-center animate-modal"
      role="alert"
    >
      <div className="w-[52px] h-[52px] rounded-[12px] bg-[var(--error-text)] text-white flex items-center justify-center shrink-0">
        <AlertCircle size={28} />
      </div>
      <div className="flex flex-col gap-[6px] items-center justify-center w-full">
        <p className="m-0 text-[16px] min-[1400px]:text-[19px] leading-[24px] font-semibold text-[var(--palette-light-red-900)] whitespace-nowrap">
          {scanResult.code}
        </p>
        <span className="inline-flex items-center justify-center px-[12px] py-[5px] rounded-full bg-[var(--palette-light-red-900)] text-white text-[14px] leading-[18px] font-medium whitespace-nowrap">
          No encontrado en manifiestos
        </span>
      </div>
    </div>
  );
}
