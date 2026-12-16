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
          <svg className="coffee-steam" aria-hidden="true" viewBox="0 0 300 360" fill="none">
            <defs>
              <linearGradient id="steam-fade" x2="0" y2="1">
                <stop stopColor="#fff5e2" stopOpacity="0" />
                <stop offset=".52" stopColor="#fff5e2" stopOpacity=".68" />
                <stop offset="1" stopColor="#fff5e2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="url(#steam-fade)" strokeLinecap="round">
              <path strokeWidth="19" d="M98 355C149 272 35 242 121 155S134 60 79 4" />
              <path strokeWidth="32" d="M151 359C203 238 68 227 171 137S185 44 167 4" />
              <path strokeWidth="12" d="M213 351C141 264 265 200 204 128S171 51 234 4" />
            </g>
          </svg>
        </div>
      </div>
      <div className="hero-inner wrap">
        <div className="hero-content">
          <p className="eyebrow">Angkringan Kopi Cemeng · Lare Osing</p>
          <h1 id="hero-heading">
            <span className="hero-line"><span>Ngopi</span>{" "}<span>santai,</span></span>{" "}
            <em className="hero-line"><span>cerita</span>{" "}<span>sampai</span>{" "}<span>larut.
              <svg className="hero-flourish" aria-hidden="true" viewBox="0 0 180 22" fill="none">
                <path pathLength="1" d="M3 18Q90 -3 177 5Q134 6 87 17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span></em>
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
