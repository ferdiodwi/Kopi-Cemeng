"use client";

import { site } from "./content/site";
import Page from "./components/Page";
import "./styles.css";

export function Landing() {
  const block = site.pages[0].sections[0].blocks[0];
  return <main className="template-kopi-cemeng"><Page block={block} /></main>;
}
