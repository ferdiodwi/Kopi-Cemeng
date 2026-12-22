"use client";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { LandingImage as Image } from "../lib/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
export function Atmosphere() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    const photos = [
        { src: ui.key_assets_photos_cafe_interior_jpg, alt: pageCopy.ui_pengunjung_duduk_di_bawah_cahaya_lampu_gantun },
        { src: ui.key_assets_photos_pour_over_jpg, alt: pageCopy.ui_air_panas_dituang_perlahan_ke_saringan_kopi },
        { src: ui.key_assets_photos_afterglow_jpg, alt: pageCopy.ui_secangkir_kopi_susu_dengan_motif_daun },
    ];
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState<number | null>(null);
    function move(step: number) {
        setIndex(current => current === null ? null : (current + step + photos.length) % photos.length);
    }
    return (<section className="wrap section atmosphere" id="suasana" aria-labelledby={ui.key_atmosphere_heading}>
      <div data-reveal>
        <p className="eyebrow" {...copySlot(copyFields.text_suasana_galeri_ilustrasi)}>{pageCopy.text_suasana_galeri_ilustrasi}</p>
        <h2 id="atmosphere-heading" {...copySlot(copyFields.text_di_sela)}>{pageCopy.text_di_sela}<em {...copySlot(copyFields.text_obrolan)}>{pageCopy.text_obrolan}</em></h2>
      </div>
      <div className="gallery" data-reveal>
        {photos.map(({ src, alt }, i) => (<button type="button" className="gallery-item" key={src} aria-haspopup={ui.key_dialog} aria-label={(pageCopy.ui_perbesar_gambar + (i + 1) + ui.key_value + alt + ui.key_value_2)} onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
            <span className="gallery-depth">
              <Image src={src} alt={alt} fill sizes={i === 0 ? ui.key_max_width_680px_90vw_max_width_1300px_42vw_54 : ui.key_max_width_680px_45vw_max_width_1300px_24vw_30}/>
            </span>
            <Maximize2 aria-hidden="true" size={18}/>
          </button>))}
      </div>
      <dialog className="gallery-dialog" ref={dialog} aria-label={pageCopy.label_galeri_ilustrasi} onClose={() => setIndex(null)} onClick={event => {
            if (event.target === event.currentTarget)
                dialog.current?.close();
        }} onKeyDown={event => {
            if (event.key === ui.key_arrowright)
                move(1);
            if (event.key === ui.key_arrowleft)
                move(-1);
        }}>
        <button className="dialog-close" type="button" aria-label={pageCopy.label_tutup_galeri} onClick={() => dialog.current?.close()}><X size={22}/></button>
        {index !== null && (<div className="gallery-view">
            <Image key={index} src={photos[index].src} alt={photos[index].alt} fill sizes="(max-width: 1200px) 96vw, 1120px"/>
          </div>)}
        <div className="gallery-controls">
          <button type="button" aria-label={pageCopy.label_gambar_sebelumnya} onClick={() => move(-1)}><ArrowLeft size={20}/></button>
          <p aria-live={ui.key_polite}>{index !== null && (ui.key_value_2 + (index + 1) + ui.key_value_3 + photos.length + ui.key_value_2)}</p>
          <button type="button" aria-label={pageCopy.label_gambar_berikutnya} onClick={() => move(1)}><ArrowRight size={20}/></button>
        </div>
      </dialog>
    </section>);
}
