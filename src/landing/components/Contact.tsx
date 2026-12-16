import { ArrowUpRight, MapPin } from "lucide-react";
import { business } from "../content/site";
import { VisitCta } from "./VisitCta";

export function Contact() {
  return (
    <div className="visit-band">
      <section className="wrap section visit" id="visit" aria-labelledby="visit-heading">
        <div className="visit-main">
          <div className="visit-copy" data-reveal>
            <p className="eyebrow">Sempusari · Jember</p>
            <h2 id="visit-heading">Mampir ke <em>Kopi Cemeng.</em></h2>
            <a className="visit-map-button directions-link" href={business.mapsUrl} target="_blank" rel="noreferrer">
              Buka Google Maps <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="visit-map" data-reveal>
            <div aria-hidden="true"><MapPin />Jl. Hayam Wuruk, Sempusari</div>
            <iframe src={business.mapsEmbedUrl} title="Lokasi Angkringan Kopi Cemeng Lare Osing di Google Maps"
              width="600" height="450" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          </div>
        </div>
        <div className="visit-details" data-reveal>
          <div className="visit-detail">
            <h3>Alamat</h3>
            <address>{business.address}</address>
          </div>
          <div className="visit-detail">
            <h3>Jam buka</h3>
            <p>{business.days}</p>
            <p>{business.hours}</p>
          </div>
          <VisitCta />
        </div>
      </section>
    </div>
  );
}
