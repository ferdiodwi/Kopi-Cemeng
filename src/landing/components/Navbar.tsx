"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "../content/site";
import { ActionLink } from "../ui/ActionLink";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Navigasi utama">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>Kopi Cemeng</a>
        <div className="desktop-navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <ActionLink href="#menu" className="navigation-action">Lihat menu</ActionLink>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="mobile-navigation" className="mobile-navigation" hidden={!open}>
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
          <a className="button" href="#menu" onClick={() => setOpen(false)}>Lihat menu</a>
        </div>
      </nav>
    </header>
  );
}
