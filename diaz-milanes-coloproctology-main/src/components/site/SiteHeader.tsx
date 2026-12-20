import { Menu, X } from "lucide-react";
import { useState } from "react";

import { doctor, navLinks } from "@/content/site";

export function Monogram({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      className={`grid size-11 shrink-0 place-items-center border border-brass font-display text-base tracking-tight ${
        onDark ? "text-primary-foreground" : "text-primary"
      }`}
      aria-hidden="true"
    >
      DM
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label={`${doctor.name}, inicio`}>
          <Monogram />
          <span className="min-w-0 leading-tight">
            <strong className="block truncate text-sm font-semibold text-primary">{doctor.name}</strong>
            <span className="block truncate text-xs text-muted-foreground">{doctor.specialty}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-foreground/80 lg:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brass">
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
          >
            Pedir cita
          </a>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center text-primary lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open ? (
        <nav id="menu-movil" className="border-t border-border bg-background lg:hidden" aria-label="Navegación móvil">
          <div className="container-site flex flex-col py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-border py-3.5 text-base font-medium text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="mt-4 bg-primary px-5 py-3.5 text-center text-base font-semibold text-primary-foreground"
              onClick={() => setOpen(false)}
            >
              Pedir cita
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
