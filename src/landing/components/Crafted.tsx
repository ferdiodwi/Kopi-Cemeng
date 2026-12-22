"use client";
import { LandingLink } from "../lib/link";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { Clock3, MapPin } from "lucide-react";
export function Crafted() {
    const { business, copy: pageCopy, copySlot } = useLandingContent();
    return (<div className="visit-strip" id="evening">
      <p><Clock3 aria-hidden="true"/>{business.days}{pageCopy.text_value_2}{business.hours}</p>
      <LandingLink href={business.mapsUrl} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_sempusari_kaliwates_jember)}>
        <MapPin aria-hidden="true"/>{pageCopy.text_sempusari_kaliwates_jember}</LandingLink>
    </div>);
}
