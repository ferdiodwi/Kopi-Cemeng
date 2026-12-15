import { MapPin } from "lucide-react";
import { business } from "../content/site";
import { VisitCta } from "./VisitCta";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <VisitCta />
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="wordmark">Kopi Cemeng</a>
            <p>{business.name}. Tempat singgah untuk ngopi dan bercerita di Jember.</p>
            <a className="footer-location" href={business.mapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} aria-hidden="true" /><span>Sempusari, Kaliwates, Jember</span>
            </a>
          </div>
          <div className="footer-links">
            <div><h3>Menu</h3><a href="#menu">Pilihan menu</a><a href="#contact">Informasi harga</a><a href="#evening">Malam di Cemeng</a></div>
            <div><h3>Cerita</h3><a href="#about">Awal mula</a><a href="#notes">Ulasan pengunjung</a><a href="#visit">Lokasi angkringan</a></div>
            <div><h3>Mampir</h3><span>{business.days}</span><span>{business.hours}</span><a className="phone-link" href={business.phoneHref}>{business.phone}</a></div>
          </div>
        </div>
        <div className="footer-bottom"><p>© 2026 Kopi Cemeng Lare Osing</p><p>Ngopi santai, cerita sampai larut.</p></div>
      </div>
    </footer>
  );
}
