"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";

export function usePageMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const reveal = context.add("reveal", (target: Element) => {
        gsap.from(target, {
          y: 16, opacity: 0, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity",
        });
      });
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          reveal(target);
        }
      });
      element.querySelectorAll("[data-reveal]").forEach((node) => {
        if (node.getBoundingClientRect().top >= window.innerHeight) observer.observe(node);
      });
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, [root]);
}
