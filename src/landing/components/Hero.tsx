import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { ActionLink } from "../ui/ActionLink";
import { Crafted } from "./Crafted";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-photo">
        <div className="hero-depth">
          <Image src="/assets/photos/hero-coffee.jpg" alt="Ilustrasi secangkir kopi dalam cangkir keramik gelap" fill preload sizes="100vw" className="hero-image" />
        </div>
      </div>
      <div className="hero-inner wrap">
        <div className="hero-content">
          <p className="eyebrow">Angkringan Kopi Cemeng · Lare Osing</p>
          <h1 id="hero-heading">
            <span className="hero-line"><span>Ngopi santai,</span></span>{" "}
            <span className="hero-line"><em>cerita sampai larut.</em></span>
          </h1>
          <p className="hero-description">Singgah di Sempusari, Jember. Rehat dari hari yang panjang dan lanjutkan obrolan malam bersama Kopi Cemeng.</p>
          <div className="hero-actions">
            <ActionLink href="#menu">Lihat menu</ActionLink>
            <a className="text-link" href="#visit">Lokasi kami <ArrowDownRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Crafted />
      </div>
    </section>
  );
}
