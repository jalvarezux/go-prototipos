import React from "react";

export default function Switch({
  checked = false,
  onChange,
  disabled = false,
  ariaLabel,
  id,
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={[
        "go-focus relative inline-flex h-[20px] w-[40px] shrink-0 items-center rounded-full transition-colors duration-150",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        checked
          ? "bg-[var(--palette-light-neutral-800,#202831)]"
          : "bg-[var(--surface-secondary,#f1f5f9)] border border-[var(--border-default,#cbd5e1)]",
      ].join(" ")}
    >
      <span
        className={[
          "pointer-events-none inline-block h-[16px] w-[16px] rounded-full bg-white shadow-[0px_1px_2px_rgba(16,24,40,0.12)] transition-transform duration-150",
          checked ? "translate-x-[22px]" : "translate-x-[1px]",
        ].join(" ")}
      />
    </button>
  );
}
