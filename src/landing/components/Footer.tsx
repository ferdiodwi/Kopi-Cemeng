"use client";
import { LandingLink } from "../lib/link";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ArrowUp } from "lucide-react";
import { Wordmark } from "../ui/Wordmark";
export function Footer() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    return (<footer className="site-footer">
      <div className="wrap">
        <div className="footer-main" data-reveal>
          <div className="footer-brand">
            <LandingLink href="#home"><Wordmark /></LandingLink>
            <p {...copySlot(copyFields.text_angkringan_lare_osing_jember)}>{pageCopy.text_angkringan_lare_osing_jember}</p>
          </div>
          <nav className="footer-links" aria-label={pageCopy.label_navigasi_bawah}>
            <LandingLink href="#menu" {...copySlot(copyFields.text_pilihan_menu)}>{pageCopy.text_pilihan_menu}</LandingLink>
            <LandingLink href="#visit" {...copySlot(copyFields.text_lokasi_jam_buka)}>{pageCopy.text_lokasi_jam_buka}</LandingLink>
            <LandingLink href="#about" {...copySlot(copyFields.text_cerita_kami)}>{pageCopy.text_cerita_kami}</LandingLink>
            <LandingLink href="#notes" {...copySlot(copyFields.text_ulasan_pengunjung)}>{pageCopy.text_ulasan_pengunjung}</LandingLink>
            <LandingLink href="#suasana" {...copySlot(copyFields.text_suasana)}>{pageCopy.text_suasana}</LandingLink>
          </nav>
        </div>
        <div className="footer-bottom" data-reveal>
          <p {...copySlot(copyFields.text_2026_kopi_cemeng_lare_osing)}>{pageCopy.text_2026_kopi_cemeng_lare_osing}</p>
          <LandingLink href="#home" {...copySlot(copyFields.text_ke_atas)}>{pageCopy.text_ke_atas}<ArrowUp size={15} aria-hidden="true"/></LandingLink>
        </div>
      </div>
    </footer>);
}
