"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { waLink, WA_MESSAGES } from "@/lib/site";

const NAV = [
  { href: "#clases", label: "Clases" },
  { href: "#academia", label: "La academia" },
  { href: "#galeria", label: "Galería" },
  { href: "#como-empezar", label: "Cómo empezar" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={"sticky top-0 z-50 transition-colors duration-300 " + (
        scrolled || open
          ? "bg-cream/85 backdrop-blur-xl shadow-[0_1px_0_rgba(122,28,50,0.12)]"
          : "bg-cream/60 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-[4.5rem]">
        <a href="#inicio" className="flex min-h-11 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-full bg-burgundy font-display text-lg font-extrabold text-cream"
          >
            R
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.05rem] font-extrabold tracking-tight text-burgundy">
              Bailes Rits
            </span>
            <span className="mt-0.5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-espresso/70">
              Escuela de baile
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium text-espresso/85 transition-colors hover:bg-blush hover:text-burgundy"
            >
              {n.label}
            </a>
          ))}
          <a
            href={waLink(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-burgundy"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Escríbenos
          </a>
        </nav>

        <button
          ref={btnRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-burgundy hover:bg-blush lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-4 w-6">
            <span
              className={"absolute left-0 top-0 h-0.5 w-6 rounded bg-current transition-transform duration-300 " + (
                open ? "translate-y-[7px] rotate-45" : ""
              )}
            />
            <span
              className={"absolute left-0 top-[7px] h-0.5 w-6 rounded bg-current transition-opacity duration-300 " + (
                open ? "opacity-0" : ""
              )}
            />
            <span
              className={"absolute left-0 top-[14px] h-0.5 w-6 rounded bg-current transition-transform duration-300 " + (
                open ? "-translate-y-[7px] -rotate-45" : ""
              )}
            />
          </span>
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Menú móvil"
        hidden={!open}
        className="menu-panel border-t border-burgundy/10 bg-cream/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 pb-5 pt-2 sm:px-6">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-burgundy/10 font-display text-lg font-semibold text-espresso"
              >
                {n.label}
                <span aria-hidden="true" className="text-gold-deep">→</span>
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-crimson px-5 font-semibold text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escríbenos por WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
