import Image from "next/image";
import { business } from "../content/site";

export function About() {
  return (
    <div className="story-band">
      <section className="wrap section story" id="about" aria-labelledby="story-heading">
        <div className="story-image" data-reveal>
          <Image src="/assets/gerobak.svg" alt="Ilustrasi gerobak angkringan di bawah cahaya bulan" width={560} height={400} />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">Cerita Kopi Cemeng</p>
          <h2 id="story-heading">Berawal dari <em>gerobak Jilupat.</em></h2>
          <p>Pada 2021, sepasang perantau asal Banyuwangi mulai berjualan di Jember dengan gerobak kecil bernama Jilupat.</p>
          <p>Dari gerobak itu tumbuh Kopi Cemeng Lare Osing, angkringan di Sempusari tempat orang mampir selepas petang dan mengobrol sampai lewat tengah malam.</p>
          <a className="history-source" href={business.historySource} target="_blank" rel="noreferrer">Sumber cerita · UIN KHAS Jember, 2023</a>
        </div>
      </section>
    </div>
  );
}
