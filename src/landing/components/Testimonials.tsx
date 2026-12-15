import { business } from "../content/site";

export function Testimonials() {
  return (
    <div className="band notes-band">
      <section className="section customer-notes" id="notes" aria-labelledby="notes-heading">
        <div className="section-heading-copy">
          <p className="eyebrow">Dari pengunjung</p>
          <h2 id="notes-heading">Yang singgah, punya cerita.</h2>
        </div>
        <div className="review-summary" data-reveal>
          <div className="review-score">
            <p><strong>{business.rating}</strong><span> / 5</span></p>
            <span className="review-stars" aria-hidden="true">★★★★★</span>
            <p>{business.reviewCount} ulasan di Google Maps</p>
          </div>
          <div className="review-copy">
            <h3>Cerita mereka, langsung dari Maps.</h3>
            <p>Kenali Kopi Cemeng lewat penilaian dan pengalaman pengunjung yang pernah mampir.</p>
            <a className="text-link reviews-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Baca ulasan di Google Maps</a>
            <p className="content-note">Data Google Maps · {business.listingChecked}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
