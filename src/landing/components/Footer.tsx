import { ArrowUp } from "lucide-react";
import { Wordmark } from "../ui/Wordmark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main" data-reveal>
          <div className="footer-brand">
            <a href="#home"><Wordmark /></a>
            <p>Angkringan Lare Osing · Jember</p>
          </div>
          <nav className="footer-links" aria-label="Navigasi bawah">
            <a href="#menu">Pilihan menu</a>
            <a href="#visit">Lokasi &amp; jam buka</a>
            <a href="#about">Cerita Kami</a>
            <a href="#notes">Ulasan pengunjung</a>
            <a href="#suasana">Suasana</a>
          </nav>
        </div>
        <div className="footer-bottom" data-reveal>
          <p>© 2026 Kopi Cemeng Lare Osing</p>
          <a href="#home">Ke atas <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
