import { Phone } from "lucide-react";
import { business } from "../content/site";

export function VisitCta() {
  return (
    <div className="visit-detail" id="contact">
      <h3>Telepon</h3>
      <a className="phone-link" href={business.phoneHref}>
        <Phone size={16} aria-hidden="true" />{business.phone}
      </a>
    </div>
  );
}
