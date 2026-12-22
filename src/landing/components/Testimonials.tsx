"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ArrowUpRight } from "lucide-react";
export function Testimonials() {
    const { business, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    return (<section className="wrap review-summary" id="notes" aria-label={pageCopy.text_ulasan_pengunjung} data-reveal>
      <p className="review-score">
        <span className="sr-only" {...dataSlot(business, fieldNames.rating)}>{business.rating}{pageCopy.text_dari_5}</span>
        <span aria-hidden="true" data-rating={business.rating} {...dataSlot(business, fieldNames.rating)}>{business.rating}</span>
        <small aria-hidden="true">{pageCopy.text_5}</small>
      </p>
      <div className="review-copy">
        <p {...dataSlot(business, fieldNames.reviewCount)}>{business.reviewCount}{pageCopy.text_ulasan_di_google_maps}</p>
        <p className="content-note">{business.listingChecked}</p>
      </div>
      <LandingLink className="text-link reviews-link" href={business.mapsUrl} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_baca_ulasan)}>{pageCopy.text_baca_ulasan}<ArrowUpRight size={16} aria-hidden="true"/>
      </LandingLink>
    </section>);
}
