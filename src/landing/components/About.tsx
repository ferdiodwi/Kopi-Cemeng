import { CartScene } from "../ui/CartScene";

export function About() {
  return (
    <div className="story-band">
      <section className="wrap section story" id="about" aria-labelledby="story-heading">
        <div className="story-image" data-reveal>
          <CartScene />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">Cerita Kami</p>
          <h2 id="story-heading">Berawal dari <em>gerobak Jilupat.</em></h2>
          <p>Pada 2021, sepasang perantau asal Banyuwangi mulai berjualan di Jember dengan gerobak kecil bernama Jilupat.</p>
          <p>Dari gerobak itu tumbuh Kopi Cemeng Lare Osing, angkringan di Sempusari tempat orang mampir selepas petang dan mengobrol sampai lewat tengah malam.</p>
        </div>
      </section>
    </div>
  );
}
