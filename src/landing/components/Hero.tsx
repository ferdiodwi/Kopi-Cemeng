"use client";
import { LandingLink } from "../lib/link";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { LandingImage as Image } from "../lib/image";
import { ArrowDownRight } from "lucide-react";
import { ActionLink } from "../ui/ActionLink";
import { Crafted } from "./Crafted";
export function Hero() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    return (<section className="hero" id="home" aria-labelledby={ui.key_hero_heading}>
      <div className="hero-photo">
        <div className="hero-depth">
          <Image src={ui.key_assets_photos_hero_coffee_jpg} alt={pageCopy.label_ilustrasi_secangkir_kopi_dalam_cangkir_kerami} fill preload sizes="100vw" className="hero-image"/>
          <svg className="coffee-steam" aria-hidden="true" viewBox="0 0 300 360" fill="none">
            <defs>
              <linearGradient id="steam-fade" x2={ui.key_0} y2={ui.key_1}>
                <stop stopColor={ui.key_fff5e2} stopOpacity={ui.key_0}/>
                <stop offset={ui.key_52} stopColor={ui.key_fff5e2} stopOpacity={ui.key_68}/>
                <stop offset={ui.key_1} stopColor={ui.key_fff5e2} stopOpacity={ui.key_0}/>
              </linearGradient>
            </defs>
            <g stroke="url(#steam-fade)" strokeLinecap={ui.key_round}>
              <path strokeWidth="19" d="M98 355C149 272 35 242 121 155S134 60 79 4"/>
              <path strokeWidth="32" d="M151 359C203 238 68 227 171 137S185 44 167 4"/>
              <path strokeWidth="12" d="M213 351C141 264 265 200 204 128S171 51 234 4"/>
            </g>
          </svg>
        </div>
      </div>
      <div className="hero-inner wrap">
        <div className="hero-content">
          <p className="eyebrow" {...copySlot(copyFields.text_angkringan_kopi_cemeng_lare_osing)}>{pageCopy.text_angkringan_kopi_cemeng_lare_osing}</p>
          <h1 id="hero-heading">
            <span className="hero-line"><span {...copySlot(copyFields.text_ngopi)}>{pageCopy.text_ngopi}</span>{ui.key_value_5}<span {...copySlot(copyFields.text_santai)}>{pageCopy.text_santai}</span></span>{ui.key_value_5}
            <em className="hero-line"><span {...copySlot(copyFields.text_cerita)}>{pageCopy.text_cerita}</span>{ui.key_value_5}<span {...copySlot(copyFields.text_sampai)}>{pageCopy.text_sampai}</span>{ui.key_value_5}<span {...copySlot(copyFields.text_larut)}>{pageCopy.text_larut}<svg className="hero-flourish" aria-hidden="true" viewBox="0 0 180 22" fill="none">
                <path pathLength={ui.key_1} d="M3 18Q90 -3 177 5Q134 6 87 17" stroke="currentColor" strokeWidth="3" strokeLinecap={ui.key_round}/>
              </svg>
            </span></em>
          </h1>
          <p className="hero-description" {...copySlot(copyFields.text_singgah_di_sempusari_jember_rehat_dari_hari_y)}>{pageCopy.text_singgah_di_sempusari_jember_rehat_dari_hari_y}</p>
          <div className="hero-actions">
            <ActionLink href="#menu" {...copySlot(copyFields.text_lihat_menu)}>{pageCopy.text_lihat_menu}</ActionLink>
            <LandingLink className="text-link" href="#visit" {...copySlot(copyFields.text_lokasi_kami)}>{pageCopy.text_lokasi_kami}<ArrowDownRight size={16} aria-hidden="true"/></LandingLink>
          </div>
        </div>
        <Crafted />
      </div>
    </section>);
}
