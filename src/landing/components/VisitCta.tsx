import { Phone } from "lucide-react";
import { business } from "../content/site";

export function VisitCta() {
  return (
    <section className="contact-cta" aria-labelledby="contact-heading" id="contact">
      <div className="contact-cta-copy">
        <p className="eyebrow">Sebelum mampir</p>
        <h2 id="contact-heading">Ada yang ingin ditanyakan?</h2>
        <p>Hubungi angkringan untuk menanyakan menu, harga, atau informasi kunjungan.</p>
      </div>
      <a className="button phone-link" href={business.phoneHref}>
        <Phone size={17} aria-hidden="true" />{business.phone}
      </a>
    </section>
  );
}
