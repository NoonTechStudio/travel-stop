"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";

const nav = [
  { label: "Home", href: "#" },
  { label: "Flights", href: "#" },
  { label: "Packages", href: "#", active: true },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Travel Stop home">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-lg font-extrabold text-white shadow-sm">
        T
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Travel<span className="text-brand">Stop</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                n.active ? "bg-brand-50 text-brand" : "text-slate-600 hover:bg-slate-100 hover:text-ink"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#enquire"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 sm:inline-flex"
          >
            Plan my trip
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-3 py-3 text-base font-semibold ${
                n.active ? "bg-brand-50 text-brand" : "text-slate-700"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
