import { ArrowUpRight } from "lucide-react";
import { business } from "../content/site";

export function Testimonials() {
  return (
    <section className="wrap review-summary" id="notes" aria-label="Ulasan pengunjung" data-reveal>
      <p className="review-score">
        <span className="sr-only">{business.rating} dari 5</span>
        <span aria-hidden="true" data-rating={business.rating}>{business.rating}</span>
        <small aria-hidden="true"> / 5</small>
      </p>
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
