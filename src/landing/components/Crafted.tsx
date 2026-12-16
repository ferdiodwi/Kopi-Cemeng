import { Clock3, MapPin } from "lucide-react";
import { business } from "../content/site";

export function Crafted() {
  return (
    <div className="visit-strip" id="evening">
      <p><Clock3 aria-hidden="true" />{business.days}, {business.hours}</p>
      <a href={business.mapsUrl} target="_blank" rel="noreferrer">
        <MapPin aria-hidden="true" />Sempusari, Kaliwates, Jember
      </a>
      <span className="photo-caption">Foto ilustrasi</span>
    </div>
  );
}
