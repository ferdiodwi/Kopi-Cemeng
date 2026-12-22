"use client";
import { LandingLink } from "./lib/link";
import { Fragment, type ReactNode } from "react";
import { copyFields } from "./lib/copy-fields";
import { useLandingContent } from "./lib/content";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Collection } from "./components/Collection";
import { About } from "./components/About";
import { Atmosphere } from "./components/Atmosphere";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { PageMotion } from "./ui/PageMotion";
export function LandingView() {
    const { pageLayout } = useLandingContent();
    const { copy: pageCopy, copySlot } = useLandingContent();
    const layoutViews: Record<string, ReactNode> = {
        hero: <Hero />,
        collection: <Collection />,
        about: <About />,
        atmosphere: <Atmosphere />,
        testimonials: <Testimonials />,
        contact: <Contact />
    };
    return (<PageMotion>
      <LandingLink className="skip-link" href="#main-content" {...copySlot(copyFields.text_lewati_ke_konten_utama)}>{pageCopy.text_lewati_ke_konten_utama}</LandingLink>
      <Navbar />
      <div id="main-content" tabIndex={-1}>{[...pageLayout].filter(section => section.is_active !== false).sort((a, b) => a.order - b.order).map(section => <Fragment key={section.key}>{layoutViews[section.key]}</Fragment>)}</div>
      <Footer />
    </PageMotion>);
}
