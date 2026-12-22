"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { Phone } from "lucide-react";
export function VisitCta() {
    const { business, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    return (<div className="visit-detail" id="contact">
      <h3 {...copySlot(copyFields.text_telepon)}>{pageCopy.text_telepon}</h3>
      <LandingLink className="phone-link" href={business.phoneHref} {...dataSlot(business, fieldNames.phone)}>
        <Phone size={16} aria-hidden="true"/>{business.phone}
      </LandingLink>
    </div>);
}
