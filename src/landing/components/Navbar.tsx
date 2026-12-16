"use client";

import { MapPin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { business, navigation } from "../content/site";
import { Wordmark } from "../ui/Wordmark";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const sections = navigation.map((item) => ({
      href: item.href,
      element: document.getElementById(item.href.slice(1)),
    }));
    const updateActiveSection = () => {
      frame = 0;
      const threshold = Math.max((headerRef.current?.offsetHeight ?? 80) + 48, window.innerHeight / 3);
      let current = navigation[0].href;
      for (const section of sections) {
        if (section.element && section.element.getBoundingClientRect().top <= threshold) {
          current = section.href;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = navigation[navigation.length - 1].href;
      }
      setActive(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (open && event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 810px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <nav className="navigation wrap" aria-label="Navigasi utama">
        <a className="nav-brand" href="#home" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>
        <div className="desktop-navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}>{item.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="navigation-action" href={business.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />Petunjuk arah
          </a>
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
        </div>
        <div id="mobile-navigation" className="mobile-navigation" hidden={!open}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}
              onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <div className="mobile-menu-footer">
            <p><span>{business.days}</span><strong>{business.hours}</strong></p>
            <a className="button" href={business.mapsUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Petunjuk arah</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
