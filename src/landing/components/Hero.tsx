import Image from "next/image";
import { ActionLink } from "../ui/ActionLink";
import { business } from "../content/site";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <Image src="/assets/photos/hero-coffee.jpg" alt="Ilustrasi secangkir kopi dalam cangkir keramik gelap" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-overlay" />
      <div className="hero-inner">
        <div className="hero-content" data-reveal>
          <p className="eyebrow">Angkringan Kopi Cemeng · Lare Osing</p>
          <h1 id="hero-heading">Ngopi santai,<br />cerita sampai larut.</h1>
          <p className="hero-description">Singgah di Sempusari, Jember. Rehat dari hari yang panjang dan lanjutkan obrolan malam bersama Kopi Cemeng.</p>
          <div className="hero-actions">
            <ActionLink href="#menu">Lihat menu</ActionLink>
            <a className="text-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Petunjuk arah</a>
          </div>
        </div>
      </div>
      <span className="photo-caption">Foto ilustrasi</span>
    </section>
  );
}
