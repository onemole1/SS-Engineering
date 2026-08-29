import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Monitor, Moon, Palette, Phone, Sun, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Service" },
  { to: "/contact", label: "Contact" },
] as const;

type ThemeMode = "light" | "dark" | "system";

const themeStorageKey = "shankar-shakti-theme";

const themeOptions: Array<{
  value: ThemeMode;
  label: string;
  Icon: typeof Sun;
}> = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function resolveTheme(mode: ThemeMode) {
  if (mode !== "system") return mode;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(mode: ThemeMode) {
  const resolved = resolveTheme(mode);
  document.documentElement.classList.toggle("dark", resolved === "dark");
  document.documentElement.dataset.theme = mode;
  document.documentElement.dataset.resolvedTheme = resolved;
}

function getInitialTheme() {
  if (typeof document !== "undefined") {
    const documentTheme = document.documentElement.dataset.theme ?? null;
    if (isThemeMode(documentTheme)) return documentTheme;
  }

  if (typeof localStorage !== "undefined") {
    const storedTheme = localStorage.getItem(themeStorageKey);
    if (isThemeMode(storedTheme)) return storedTheme;
  }

  return "system";
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:font-display focus:uppercase focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container-x flex min-h-20 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" aria-label="Shankar Shakti home">
          <div className="flex h-13 w-13 items-center justify-center border border-primary/35 bg-[#f3efe4] p-1.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)]">
            <img
              src="/logo.png"
              alt="Shankar Shakti logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg uppercase tracking-wide group-hover:text-primary">
              Shankar Shakti
            </div>
            <div className="max-w-[11rem] text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Engineering & Metal Industries
            </div>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-sm border border-border bg-card/45 p-1 md:flex"
          aria-label="Primary navigation"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-4 py-2 font-display text-sm uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{
                className:
                  "px-4 py-2 font-display text-sm uppercase tracking-wider bg-secondary text-foreground",
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-3">
            <a
              href="tel:+9779856021853"
              className="btn-steel px-4 py-3 text-xs"
              aria-label="Call sales at +977 985-6021853"
            >
              <Phone size={15} /> Sales
            </a>
            <Link to="/contact" className="btn-ember px-4 py-3 text-xs">
              Quote <ArrowRight size={15} />
            </Link>
          </div>
          <ThemeMenu />
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center border border-border bg-card/70 text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-background md:hidden">
          <nav className="container-x flex flex-col gap-2 py-5" aria-label="Mobile navigation">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="border border-border bg-card/45 px-4 py-3 font-display uppercase tracking-wider text-muted-foreground"
                activeProps={{
                  className:
                    "border border-primary bg-primary text-primary-foreground px-4 py-3 font-display uppercase tracking-wider",
                }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-ember mt-2">
              Request Quote <ArrowRight size={18} />
            </Link>
            <ThemeMenu variant="mobile" />
          </nav>
        </div>
      )}
    </header>
  );
}

function ThemeMenu({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedTheme = localStorage.getItem(themeStorageKey);
    const nextTheme = isThemeMode(storedTheme) ? storedTheme : "system";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  useEffect(() => {
    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = () => applyTheme("system");

    media.addEventListener("change", handleSystemThemeChange);
    return () => media.removeEventListener("change", handleSystemThemeChange);
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [menuOpen]);

  function chooseTheme(nextTheme: ThemeMode) {
    setTheme(nextTheme);
    localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
    setMenuOpen(false);
  }

  return (
    <div
      ref={menuRef}
      className={variant === "mobile" ? "relative mt-2" : "relative"}
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        className={
          variant === "mobile"
            ? "inline-flex w-full items-center justify-center gap-2 border border-border bg-card/45 px-4 py-3 font-display text-sm uppercase tracking-wider text-foreground"
            : "inline-flex h-11 w-11 items-center justify-center border border-border bg-card/45 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        }
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-label="Change color theme"
        title="Theme"
      >
        <Palette size={17} />
        {variant === "mobile" ? <span>Theme</span> : null}
      </button>

      {menuOpen && (
        <div
          className={
            variant === "mobile"
              ? "mt-2 border border-border bg-popover p-2 text-popover-foreground shadow-hard"
              : "absolute right-0 top-full mt-2 w-40 border border-border bg-popover p-2 text-popover-foreground shadow-hard"
          }
          role="menu"
          aria-label="Choose color theme"
        >
          <div className="px-3 py-2 font-display text-xs uppercase tracking-widest text-muted-foreground">
            Theme
          </div>
          <div className="space-y-1" role="radiogroup" aria-label="Theme mode">
            {themeOptions.map(({ value, label, Icon }) => {
              const isActive = theme === value;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => chooseTheme(value)}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left font-display text-sm uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                  role="radio"
                  aria-checked={isActive}
                >
                  <Icon size={15} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
