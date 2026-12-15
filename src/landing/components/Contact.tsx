import { MapPin } from "lucide-react";
import { business } from "../content/site";

export function Contact() {
  return (
    <div className="band visit-band">
      <section className="visit" id="visit" aria-labelledby="visit-heading">
        <div className="visit-map">
          <iframe src={business.mapsEmbedUrl} title="Lokasi Angkringan Kopi Cemeng Lare Osing di Google Maps"
            width="600" height="450" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
        <div className="visit-copy" data-reveal>
          <MapPin className="visit-pin" size={25} strokeWidth={1.7} aria-hidden="true" />
          <h2 id="visit-heading">Mampir dulu.<br />Duduk sebentar.</h2>
          <address>{business.address}</address>
          <p className="visit-hours"><span>{business.days}</span><strong>{business.hours}</strong></p>
          <a className="button directions-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Petunjuk arah</a>
        </div>
      </section>
    </div>
  );
}
