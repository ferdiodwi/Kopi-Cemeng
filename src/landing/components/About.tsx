"use client";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { CartScene } from "../ui/CartScene";
export function About() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    return (<div className="story-band">
      <section className="wrap section story" id="about" aria-labelledby={ui.key_story_heading}>
        <div className="story-image" data-reveal>
          <CartScene />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow" {...copySlot(copyFields.text_cerita_kami)}>{pageCopy.text_cerita_kami}</p>
          <h2 id="story-heading" {...copySlot(copyFields.text_berawal_dari)}>{pageCopy.text_berawal_dari}<em {...copySlot(copyFields.text_gerobak_jilupat)}>{pageCopy.text_gerobak_jilupat}</em></h2>
          <p {...copySlot(copyFields.text_pada_2021_sepasang_perantau_asal_banyuwangi_m)}>{pageCopy.text_pada_2021_sepasang_perantau_asal_banyuwangi_m}</p>
          <p {...copySlot(copyFields.text_dari_gerobak_itu_tumbuh_kopi_cemeng_lare_osin)}>{pageCopy.text_dari_gerobak_itu_tumbuh_kopi_cemeng_lare_osin}</p>
        </div>
      </section>
    </div>);
}
