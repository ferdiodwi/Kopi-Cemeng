"use client";

import { useRef, type ReactNode } from "react";
import { usePageMotion } from "../gsap/use-page-motion";

export function PageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root);
  return <div ref={root} className="site-shell">{children}</div>;
}
