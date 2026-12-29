import React, { useState } from "react";
import {
  Banknote,
  Bell,
  Building2,
  ChartLine,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  CircleHelp,
  Gauge,
  Home,
  Languages,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Package,
  Route,
  ScanLine,
  Search,
  Truck,
  Undo2,
  X,
} from "lucide-react";
import magoLogo from "../assets/mago-logo.svg";
import proshipsAvatar from "../assets/proships-avatar.png";
import userAvatar from "../assets/user-avatar.png";

const OPERATION_ITEMS = [
  { label: "Dashboard", Icon: Gauge },
  {
    label: "Depósito",
    Icon: Package,
    collapsible: true,
    children: [
      { label: "Manifiestos", Icon: Megaphone, active: true },
      { label: "Control de carga", Icon: ScanLine },
      { label: "Devoluciones", Icon: Undo2 },
    ],
  },
  { label: "Devoluciones", Icon: Undo2, hasChevronDown: true },
  { label: "Rendición de cuentas", Icon: Banknote },
  { label: "Recolección", Icon: Truck },
  { label: "Normalización", Icon: MapPin },
  { label: "Planificación", Icon: Route },
  { label: "Paquetes", Icon: Package },
  { label: "Órdenes", Icon: Mail },
];

export function Sidebar({ collapsed, onToggleCollapse, onSelectNav }) {
  const [depositoOpen, setDepositoOpen] = useState(true);
  const [empresaOpen, setEmpresaOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("es");

  return (
    <aside
      className={[
        "hidden sm:flex flex-col shrink-0 sticky top-0 h-screen bg-[var(--surface-paper)] rounded-tr-[16px] shadow-[0px_0px_2px_rgba(30,41,59,0.04),8px_0px_8px_rgba(30,41,59,0.08)] select-none z-20 transition-[width] duration-200",
        collapsed ? "w-[76px]" : "w-[76px] min-[1101px]:w-[228px]",
      ].join(" ")}
    >
      {/* Header: Logo + Collapse */}
      <div className="flex flex-col gap-[20px] px-[20px] pt-[20px] pb-[12px] shrink-0">
        <div className="flex items-center justify-between h-[24px]">
          <div className="flex items-center overflow-hidden">
            {collapsed ? (
              <span className="font-extrabold italic text-[16px] text-[var(--primary-main)] mx-auto">
                M
              </span>
            ) : (
              <>
                <img
                  src={magoLogo}
                  alt="MAGO"
                  className="hidden min-[1101px]:block h-[18px] w-auto"
                />
                <span className="min-[1101px]:hidden font-extrabold italic text-[16px] text-[var(--primary-main)]">
                  M
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden min-[1101px]:inline-flex items-center justify-center w-[24px] h-[24px] rounded-[var(--radius-buttons)] text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] transition-colors"
            aria-label={collapsed ? "Expandir menú" : "Contraer menú"}
            title={collapsed ? "Expandir menú" : "Contraer menú"}
          >
            {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
          </button>
        </div>

        {/* Cliente */}
        <div
          className={[
            "flex items-center gap-[8px] h-[36px]",
            collapsed ? "justify-center" : "justify-center min-[1101px]:justify-start",
          ].join(" ")}
        >
          <img
            src={proshipsAvatar}
            alt="Proships"
            className="w-[36px] h-[36px] rounded-full object-cover shrink-0"
          />
          {!collapsed && (
            <span className="hidden min-[1101px]:inline text-[14px] font-semibold text-[var(--text-high)] truncate">
              Proships
            </span>
          )}
        </div>
      </div>

      {/* Main Nav */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col"
        style={{ scrollbarWidth: "none" }}
      >
        {/* EMPRESA */}
        <div className="flex flex-col gap-[8px] px-[20px] pt-[20px] pb-[12px]">
          {!collapsed && (
            <div className="hidden min-[1101px]:block text-[10px] font-normal uppercase tracking-[0.04em] text-[var(--text-low)]">
              empresa
            </div>
          )}
          <button
            type="button"
            onClick={() => setEmpresaOpen((v) => !v)}
            title="Empresa"
            className="flex items-center gap-[8px] h-[40px] pl-[12px] pr-[8px] rounded-[8px] text-[14px] font-medium text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors w-full"
          >
            <Building2 size={16} className="shrink-0" aria-hidden="true" />
            {!collapsed && (
              <>
                <span className="hidden min-[1101px]:inline flex-1 text-left truncate">
                  Empresa
                </span>
                <ChevronDown
                  size={18}
                  className={`hidden min-[1101px]:block shrink-0 transition-transform ${
                    empresaOpen ? "rotate-180" : ""
                  }`}
                />
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectNav?.("Control de eventos")}
            title="Control de eventos"
            className="flex items-center gap-[8px] h-[40px] pl-[12px] pr-[8px] rounded-[8px] text-[14px] font-medium text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors w-full"
          >
            <ChartLine size={16} className="shrink-0" aria-hidden="true" />
            {!collapsed && (
              <span className="hidden min-[1101px]:inline flex-1 text-left truncate">
                Control de eventos
              </span>
            )}
          </button>
        </div>

        {/* OPERACIÓN */}
        <div className="flex flex-col gap-[8px] px-[20px] pt-[20px] pb-[12px]">
          {!collapsed && (
            <div className="hidden min-[1101px]:block text-[10px] font-normal uppercase tracking-[0.04em] text-[var(--text-low)]">
              operación
            </div>
          )}

          {OPERATION_ITEMS.map((item, idx) => {
            if (item.collapsible) {
              return (
                <div key={idx} className="flex flex-col gap-[4px]">
                  <button
                    type="button"
                    onClick={() => setDepositoOpen((v) => !v)}
                    title={item.label}
                    className="flex items-center gap-[8px] h-[40px] pl-[12px] pr-[8px] rounded-[8px] text-[14px] font-medium text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors w-full"
                  >
                    <item.Icon size={16} className="shrink-0" aria-hidden="true" />
                    {!collapsed && (
                      <>
                        <span className="hidden min-[1101px]:inline flex-1 text-left truncate">
                          {item.label}
                        </span>
                        {depositoOpen ? (
                          <ChevronUp size={18} className="hidden min-[1101px]:block shrink-0" />
                        ) : (
                          <ChevronDown size={18} className="hidden min-[1101px]:block shrink-0" />
                        )}
                      </>
                    )}
                  </button>
                  {depositoOpen && !collapsed && (
                    <div className="hidden min-[1101px]:flex flex-col gap-[4px] pl-[24px]">
                      {item.children.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => onSelectNav?.(sub.label)}
                          className={[
                            "flex items-center gap-[8px] h-[40px] pl-[12px] pr-[8px] rounded-[8px] text-[14px] transition-colors w-full text-left",
                            sub.active
                              ? "bg-[var(--surface-secondary)] font-semibold text-[var(--text-high)]"
                              : "font-medium text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)]",
                          ].join(" ")}
                        >
                          <sub.Icon size={16} className="shrink-0" aria-hidden="true" />
                          <span className="truncate">{sub.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                onClick={() => onSelectNav?.(item.label)}
                title={item.label}
                className="flex items-center gap-[8px] h-[40px] pl-[12px] pr-[8px] rounded-[8px] text-[14px] font-medium text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-high)] transition-colors w-full"
              >
                <item.Icon size={16} className="shrink-0" aria-hidden="true" />
                {!collapsed && (
                  <>
                    <span className="hidden min-[1101px]:inline flex-1 text-left truncate">
                      {item.label}
                    </span>
                    {item.hasChevronDown && (
                      <ChevronDown size={18} className="hidden min-[1101px]:block shrink-0" />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider + User Footer */}
      <div className="border-t border-[var(--border-divider)] bg-[var(--surface-paper)] px-[20px] pt-[20px] pb-[12px] flex flex-col gap-[8px] shrink-0">
        <div
          className={[
            "flex items-center gap-[8px]",
            collapsed ? "justify-center" : "justify-center min-[1101px]:justify-start",
          ].join(" ")}
        >
          <img
            src={userAvatar}
            alt="Juan Pérez"
            className="w-[36px] h-[36px] rounded-full object-cover shrink-0"
          />
          {!collapsed && (
            <div className="hidden min-[1101px]:block min-w-0">
              <div className="text-[14px] font-medium leading-[18px] text-[var(--text-high)] truncate">
                Juan Pérez
              </div>
              <div className="text-[12px] leading-[16px] text-[var(--text-medium)] truncate">
                jperez@gmail.com
              </div>
            </div>
          )}
        </div>

        <div
          className={[
            "flex items-center gap-[4px] relative",
            collapsed ? "justify-center" : "justify-center min-[1101px]:justify-start",
          ].join(" ")}
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className={[
                "w-[36px] h-[36px] inline-flex items-center justify-center rounded-[var(--radius-buttons)] text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] transition-colors",
                langOpen ? "bg-[var(--surface-hover)]" : "",
              ].join(" ")}
              aria-label="Cambiar idioma"
              title="Cambiar idioma"
            >
              <Languages size={18} />
            </button>
            {langOpen && (
              <div className="absolute left-0 bottom-[42px] w-[160px] bg-[var(--surface-paper)] border border-[var(--border-default)] rounded-[8px] shadow-[var(--shadow-lg)] overflow-hidden z-40">
                {[
                  { id: "es", label: "Español" },
                  { id: "en", label: "Inglés" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setLang(opt.id);
                      setLangOpen(false);
                    }}
                    className="w-full h-[44px] px-[12px] flex items-center gap-[12px] text-[14px] text-[var(--text-high)] hover:bg-[var(--surface-secondary)] transition-colors text-left"
                  >
                    <span
                      className={[
                        "w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0",
                        lang === opt.id
                          ? "border-[var(--primary-main)]"
                          : "border-[var(--border-default)]",
                      ].join(" ")}
                    >
                      {lang === opt.id && (
                        <span className="w-[8px] h-[8px] rounded-full bg-[var(--primary-main)]" />
                      )}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              type="button"
              onClick={() => onSelectNav?.("Cerrar sesión")}
              className="hidden min-[1101px]:inline-flex w-[36px] h-[36px] items-center justify-center rounded-[var(--radius-buttons)] text-[var(--text-medium)] hover:bg-[var(--surface-secondary)] transition-colors"
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ globalSearch, onGlobalSearchChange, onQuickFillScan }) {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <header className="min-h-[60px] border-b border-[var(--border-divider)] bg-[var(--surface-secondary)] flex items-center justify-between gap-[16px] px-4 sm:px-[44px] lg:px-[64px] py-[12px] flex-wrap relative z-10">
      <nav
        className="flex items-center gap-[2px] text-[16px] leading-[20px] text-[var(--text-medium)]"
        aria-label="Ruta de navegación"
      >
        <span className="p-[4px] inline-flex items-center justify-center text-[var(--text-medium)]">
          <Home size={16} aria-hidden="true" />
        </span>
        <ChevronRight size={18} className="text-[var(--text-low)]" aria-hidden="true" />
        <span className="p-[4px] hidden sm:inline">Manifiestos</span>
        <ChevronRight size={18} className="text-[var(--text-low)] hidden sm:inline" aria-hidden="true" />
        <span className="p-[4px] font-semibold text-[var(--text-high)]">Control</span>
      </nav>

      <div className="flex items-center gap-[12px]">
        <div className="relative w-[180px] sm:w-[229px]">
          <Search
            size={18}
            className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--text-low)] pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            placeholder="Buscar..."
            aria-label="Buscar en control de manifiestos"
            className="go-focus w-full h-[36px] pl-[38px] pr-[12px] rounded-[var(--radius-inputs)] bg-[var(--surface-paper)] border border-[var(--border-default)] text-[14px] text-[var(--text-high)] placeholder:text-[var(--text-low)]"
          />
        </div>

        <div className="flex items-center gap-[4px] relative">
          <button
            type="button"
            onClick={() => setHelpOpen((v) => !v)}
            className={[
              "w-[36px] h-[36px] inline-flex items-center justify-center rounded-[var(--radius-buttons)] text-[var(--text-high)] hover:bg-[var(--surface-tertiary)] transition-colors",
              helpOpen ? "bg-[var(--surface-tertiary)]" : "",
            ].join(" ")}
            aria-label="Códigos de prueba y ayuda"
            title="Códigos de prueba"
          >
            <CircleHelp size={20} />
          </button>

          <button
            type="button"
            className="w-[36px] h-[36px] inline-flex items-center justify-center rounded-[var(--radius-buttons)] text-[var(--text-high)] hover:bg-[var(--surface-tertiary)] transition-colors relative"
            aria-label="Notificaciones"
          >
            <Bell size={20} />
            <span className="absolute top-[5px] right-[6px] w-[9px] h-[9px] rounded-full bg-[var(--notification-default)] border-2 border-[var(--surface-secondary)]" />
          </button>

          {helpOpen && (
            <div className="absolute right-0 top-[44px] w-[320px] bg-[var(--surface-paper)] border border-[var(--border-default)] rounded-[12px] shadow-[var(--shadow-lg)] p-[16px] z-50 animate-modal">
              <div className="flex items-center justify-between mb-[10px]">
                <span className="text-[14px] font-semibold text-[var(--text-high)]">
                  Códigos de prueba del flujo
                </span>
                <button
                  type="button"
                  onClick={() => setHelpOpen(false)}
                  className="text-[var(--text-medium)] hover:text-[var(--text-high)]"
                  aria-label="Cerrar ayuda"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-[12px] text-[var(--text-medium)] mb-[10px] leading-[16px]">
                Hacé clic en un código para cargarlo en el escáner y probar los distintos estados:
              </p>
              <div className="flex flex-col gap-[6px]">
                {[
                  { code: "MC2026121000002", note: "Macro esperado (2ª vez: Ya confirmado)" },
                  { code: "CTCAPS864520260400001", note: "Hijo de MC...0002 (deja el macro Parcial)" },
                  { code: "MC2026121000001", note: "Macro esperado (completa MFPR...331-2 al 100%)" },
                  { code: "CTCAPS864520260400008", note: "Contenedor suelto ya confirmado" },
                  { code: "CTCAPS864520260400009", note: "Contenedor suelto esperado" },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onQuickFillScan?.(item.code);
                      setHelpOpen(false);
                    }}
                    className="flex flex-col items-start px-[10px] py-[7px] rounded-[8px] border border-[var(--border-default)] hover:border-[var(--primary-main)] hover:bg-[var(--primary-100)] transition-colors text-left"
                  >
                    <span className="text-[13px] font-semibold text-[var(--text-high)]">
                      {item.code}
                    </span>
                    <span className="text-[11px] text-[var(--text-medium)]">{item.note}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
