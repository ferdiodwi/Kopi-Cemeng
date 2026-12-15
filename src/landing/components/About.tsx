import Image from "next/image";
import { ActionLink } from "../ui/ActionLink";
import { business } from "../content/site";

export function About() {
  return (
    <div className="band story-band">
      <section className="section story" id="about" aria-labelledby="story-heading">
        <div className="story-image" data-reveal>
          <Image src="/assets/photos/pour-over.jpg" alt="Ilustrasi proses penyajian kopi" fill sizes="(max-width: 1199px) 100vw, 600px" />
          <span className="photo-caption">Foto ilustrasi</span>
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">Cerita Kopi Cemeng</p>
          <h2 id="story-heading">Berawal dari gerobak, tumbuh bersama cerita.</h2>
          <p>Kopi Cemeng Lare Osing dirintis pada 2021 oleh pasangan asal Banyuwangi. Awalnya, usaha ini hadir lewat gerobak kecil bernama Jilupat, lalu berkembang menjadi angkringan tempat singgah di Jember.</p>
          <div className="roast-note">
            <p className="story-highlight">Sepotong suasana angkringan di tengah malam Jember.</p>
          </div>
          <a className="content-note history-source" href={business.historySource} target="_blank" rel="noreferrer">Catatan sejarah: penelitian UIN KHAS Jember, 2023</a>
          <ActionLink href="#visit">Mampir ke Cemeng</ActionLink>
        </div>
      </section>
    </div>
  );
}
