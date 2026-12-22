"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "../ui/Wordmark";
export function Navbar() {
    const { business, navigation, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string>(ui.key_home);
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
            headerRef.current?.classList.toggle(ui.key_is_compact, window.scrollY > 48);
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
            if (!frame)
                frame = requestAnimationFrame(updateActiveSection);
        };
        scheduleUpdate();
        window.addEventListener(ui.key_scroll, scheduleUpdate, { passive: true });
        window.addEventListener(ui.key_resize, scheduleUpdate);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener(ui.key_scroll, scheduleUpdate);
            window.removeEventListener(ui.key_resize, scheduleUpdate);
        };
    }, [navigation]);
    useEffect(() => {
        const links = linksRef.current;
        const current = links?.querySelector<HTMLElement>(ui.key_aria_current);
        if (!links || !current)
            return;
        const positionLine = () => {
            links.style.setProperty(ui.key_line_left, current.offsetLeft + ui.key_px);
            links.style.setProperty(ui.key_line_width, current.offsetWidth + ui.key_px);
        };
        positionLine();
        const observer = new ResizeObserver(positionLine);
        observer.observe(links);
        return () => observer.disconnect();
    }, [active]);
    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === ui.key_escape && open) {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        const closeOutside = (event: PointerEvent) => {
            if (open && event.target instanceof Node && !headerRef.current?.contains(event.target)) {
                setOpen(false);
            }
        };
        const desktop = window.matchMedia(ui.key_min_width_810px);
        const closeOnDesktop = () => {
            if (desktop.matches)
                setOpen(false);
        };
        document.addEventListener(ui.key_keydown, closeOnEscape);
        document.addEventListener(ui.key_pointerdown, closeOutside);
        desktop.addEventListener(ui.key_change, closeOnDesktop);
        return () => {
            document.removeEventListener(ui.key_keydown, closeOnEscape);
            document.removeEventListener(ui.key_pointerdown, closeOutside);
            desktop.removeEventListener(ui.key_change, closeOnDesktop);
        };
    }, [open]);
    return (<header ref={headerRef} className="site-header" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
                setOpen(false);
        }}>
      <nav className="navigation wrap" aria-label={pageCopy.label_navigasi_utama}>
        <LandingLink className="nav-brand" href="#home" onClick={() => setOpen(false)}>
          <Wordmark />
        </LandingLink>
        <div className="desktop-navigation" ref={linksRef}>
          {navigation.map((item) => (<LandingLink key={item.href} href={item.href} aria-current={active === item.href ? ui.key_location : undefined} {...dataSlot(item, fieldNames.label)}>{item.label}</LandingLink>))}
        </div>
        <div className="nav-actions">
          <LandingLink className="navigation-action" href={business.whatsappUrl} target="_blank" rel="noreferrer" aria-label={pageCopy.label_pesan_sekarang_lewat_whatsapp} onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
              <path fillRule={ui.key_evenodd} d="M12 1a11 11 0 1 1-5.3 20.64L1 23.15l1.53-5.6A11 11 0 0 1 12 1Zm0 1.9a9.1 9.1 0 0 0-7.62 14.08l.21.34-.9 3.16 3.28-.86.33.19A9.1 9.1 0 1 0 12 2.9Z"/>
              <path d="M8.2 6.7c-.4 0-.7.15-.97.46-.37.41-1.1 1.14-1.1 2.67 0 1.54 1.14 3.02 1.3 3.23.16.21 2.24 3.48 5.5 4.73 2.7 1.04 3.28.65 3.87.59.59-.05 1.91-.78 2.18-1.54.26-.75.26-1.4.18-1.53-.08-.14-.3-.22-.62-.38l-2.25-1.06c-.3-.11-.51-.16-.73.16l-1.03 1.27c-.18.21-.37.24-.69.08a8.8 8.8 0 0 1-4.12-3.6c-.2-.32 0-.48.14-.64.83-.96.96-1.12.72-1.68l-.99-2.36c-.14-.35-.34-.4-.59-.4Z" transform={ui.key_translate_5_15_scale_92}/>
            </svg>
            <span {...copySlot(copyFields.text_pesan)}>{pageCopy.text_pesan}<span className="order-suffix" {...copySlot(copyFields.text_sekarang)}>{pageCopy.text_sekarang}</span></span>
          </LandingLink>
          <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls={ui.key_mobile_navigation} aria-label={open ? pageCopy.ui_tutup_navigasi : pageCopy.ui_buka_navigasi} onClick={() => setOpen(!open)}>
            {open ? <X size={21}/> : <Menu size={21}/>}
          </button>
        </div>
        <div id="mobile-navigation" className="mobile-navigation" hidden={!open}>
          {navigation.map((item) => (<LandingLink key={item.href} href={item.href} aria-current={active === item.href ? ui.key_location : undefined} onClick={() => setOpen(false)} {...dataSlot(item, fieldNames.label)}>{item.label}</LandingLink>))}
          <p className="mobile-menu-footer" {...dataSlot(business, fieldNames.days)}>{business.days} <strong {...dataSlot(business, fieldNames.hours)}>{business.hours}</strong></p>
        </div>
      </nav>
    </header>);
}
