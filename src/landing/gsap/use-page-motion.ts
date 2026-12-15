"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";

export function usePageMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations: gsap.core.Tween[] = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animations.push(gsap.fromTo(entry.target, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", clearProps: "transform,opacity" }));
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    element.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    return () => { observer.disconnect(); animations.forEach((animation) => animation.kill()); };
  }, [root]);
}
