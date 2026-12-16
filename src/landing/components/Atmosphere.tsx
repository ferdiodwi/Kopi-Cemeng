"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";

const photos = [
  { src: "/assets/photos/cafe-interior.jpg", alt: "Pengunjung duduk di bawah cahaya lampu gantung" },
  { src: "/assets/photos/pour-over.jpg", alt: "Air panas dituang perlahan ke saringan kopi" },
  { src: "/assets/photos/afterglow.jpg", alt: "Secangkir kopi susu dengan motif daun" },
];

export function Atmosphere() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  function move(step: number) {
    setIndex(current => current === null ? null : (current + step + photos.length) % photos.length);
  }

  return (
    <section className="wrap section atmosphere" id="suasana" aria-labelledby="atmosphere-heading">
      <div data-reveal>
        <p className="eyebrow">Suasana · Galeri ilustrasi</p>
        <h2 id="atmosphere-heading">Di sela <em>obrolan.</em></h2>
      </div>
      <div className="gallery" data-reveal>
        {photos.map(({ src, alt }, i) => (
          <button type="button" className="gallery-item" key={src} aria-haspopup="dialog"
            aria-label={`Perbesar gambar ${i + 1}, ${alt}`}
            onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
            <span className="gallery-depth">
              <Image src={src} alt={alt} fill sizes={i === 0 ? "(max-width: 680px) 90vw, (max-width: 1300px) 42vw, 540px" : "(max-width: 680px) 45vw, (max-width: 1300px) 24vw, 300px"} />
            </span>
            <Maximize2 aria-hidden="true" size={18} />
          </button>
        ))}
      </div>
      <dialog className="gallery-dialog" ref={dialog} aria-label="Galeri ilustrasi"
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <button className="dialog-close" type="button" aria-label="Tutup galeri" onClick={() => dialog.current?.close()}><X size={22} /></button>
        {index !== null && (
          <div className="gallery-view">
            <Image key={index} src={photos[index].src} alt={photos[index].alt} fill sizes="(max-width: 1200px) 96vw, 1120px" />
          </div>
        )}
        <div className="gallery-controls">
          <button type="button" aria-label="Gambar sebelumnya" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          <p aria-live="polite">{index !== null && `${index + 1} / ${photos.length}`}</p>
          <button type="button" aria-label="Gambar berikutnya" onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>
      </dialog>
    </section>
  );
}
