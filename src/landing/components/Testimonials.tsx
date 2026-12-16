import { ArrowUpRight } from "lucide-react";
import { business } from "../content/site";

export function Testimonials() {
  return (
    <section className="wrap review-summary" id="notes" aria-label="Ulasan pengunjung" data-reveal>
      <p className="review-score">{business.rating}<span> / 5</span></p>
      <div className="review-copy">
        <p>{business.reviewCount} ulasan di Google Maps</p>
        <p className="content-note">{business.listingChecked}</p>
      </div>
      <a className="text-link reviews-link" href={business.mapsUrl} target="_blank" rel="noreferrer">
        Baca ulasan <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
