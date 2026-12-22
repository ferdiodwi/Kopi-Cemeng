"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { ArrowUpRight, MapPin } from "lucide-react";
import { VisitCta } from "./VisitCta";
export function Contact() {
    const { business, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    return (<div className="visit-band">
      <section className="wrap section visit" id="visit" aria-labelledby={ui.key_visit_heading}>
        <div className="visit-main">
          <div className="visit-copy" data-reveal>
            <p className="eyebrow" {...copySlot(copyFields.text_sempusari_jember)}>{pageCopy.text_sempusari_jember}</p>
            <h2 id="visit-heading" {...copySlot(copyFields.text_mampir_ke)}>{pageCopy.text_mampir_ke}<em {...copySlot(copyFields.text_kopi_cemeng)}>{pageCopy.text_kopi_cemeng}</em></h2>
            <LandingLink className="visit-map-button directions-link" href={business.mapsUrl} target="_blank" rel="noreferrer" {...copySlot(copyFields.text_buka_google_maps)}>{pageCopy.text_buka_google_maps}<ArrowUpRight size={18} aria-hidden="true"/>
            </LandingLink>
          </div>
          <div className="visit-map" data-reveal>
            <div aria-hidden="true" {...copySlot(copyFields.text_jl_hayam_wuruk_sempusari)}><MapPin />{pageCopy.text_jl_hayam_wuruk_sempusari}</div>
            <iframe src={business.mapsEmbedUrl} title={pageCopy.label_lokasi_angkringan_kopi_cemeng_lare_osing_di_g} width="600" height="450" loading="lazy" allowFullScreen referrerPolicy={ui.key_strict_origin_when_cross_origin}/>
          </div>
        </div>
        <div className="visit-details" data-reveal>
          <div className="visit-detail">
            <h3 {...copySlot(copyFields.text_alamat)}>{pageCopy.text_alamat}</h3>
            <address {...dataSlot(business, fieldNames.address)}>{business.address}</address>
          </div>
          <div className="visit-detail">
            <h3 {...copySlot(copyFields.text_jam_buka)}>{pageCopy.text_jam_buka}</h3>
            <p {...dataSlot(business, fieldNames.days)}>{business.days}</p>
            <p {...dataSlot(business, fieldNames.hours)}>{business.hours}</p>
          </div>
          <VisitCta />
        </div>
      </section>
    </div>);
}
