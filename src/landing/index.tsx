import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Collection } from "./components/Collection";
import { About } from "./components/About";
import { Atmosphere } from "./components/Atmosphere";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { PageMotion } from "./ui/PageMotion";

export function Landing() {
  return (
    <PageMotion>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Collection />
        <About />
        <Atmosphere />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </PageMotion>
  );
}
