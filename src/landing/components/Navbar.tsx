"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { business, navigation } from "../content/site";
import { Wordmark } from "../ui/Wordmark";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const sections = navigation.map((item) => ({
      href: item.href,
      element: document.getElementById(item.href.slice(1)),
    }));
    const updateActiveSection = () => {
      frame = 0;
      headerRef.current?.classList.toggle("is-compact", window.scrollY > 48);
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
    const links = linksRef.current;
    const current = links?.querySelector<HTMLElement>("[aria-current]");
    if (!links || !current) return;
    const positionLine = () => {
      links.style.setProperty("--line-left", current.offsetLeft + "px");
      links.style.setProperty("--line-width", current.offsetWidth + "px");
    };
    positionLine();
    const observer = new ResizeObserver(positionLine);
    observer.observe(links);
    return () => observer.disconnect();
  }, [active]);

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
        <div className="desktop-navigation" ref={linksRef}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}>{item.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            className="navigation-action"
            href={business.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Pesan Sekarang lewat WhatsApp"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
              <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.3 20.64L1 23.15l1.53-5.6A11 11 0 0 1 12 1Zm0 1.9a9.1 9.1 0 0 0-7.62 14.08l.21.34-.9 3.16 3.28-.86.33.19A9.1 9.1 0 1 0 12 2.9Z" />
              <path d="M8.2 6.7c-.4 0-.7.15-.97.46-.37.41-1.1 1.14-1.1 2.67 0 1.54 1.14 3.02 1.3 3.23.16.21 2.24 3.48 5.5 4.73 2.7 1.04 3.28.65 3.87.59.59-.05 1.91-.78 2.18-1.54.26-.75.26-1.4.18-1.53-.08-.14-.3-.22-.62-.38l-2.25-1.06c-.3-.11-.51-.16-.73.16l-1.03 1.27c-.18.21-.37.24-.69.08a8.8 8.8 0 0 1-4.12-3.6c-.2-.32 0-.48.14-.64.83-.96.96-1.12.72-1.68l-.99-2.36c-.14-.35-.34-.4-.59-.4Z" transform="translate(.5 .15) scale(.92)" />
            </svg>
            <span>Pesan<span className="order-suffix"> Sekarang</span></span>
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
          <p className="mobile-menu-footer">{business.days} <strong>{business.hours}</strong></p>
        </div>
      </nav>
    </header>
  );
}
