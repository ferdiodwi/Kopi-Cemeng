"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

function revealCart(scene: Element) {
  const find = gsap.utils.selector(scene);
  gsap.timeline({ defaults: { ease: "power2.out" } })
    .from(scene, { opacity: 0, duration: 0.45 }, 0)
    .from(find(".cart-moon"), { y: 105, duration: 1.7 }, 0)
    .from(find(".cart-stars"), { opacity: 0, duration: 1 }, 0.25)
    .from(find(".cart-lamp"), { opacity: 0.08, stagger: 0.26, duration: 0.5 }, 0.55)
    .from(find(".cart-palms"), {
      rotation: -1.6, transformOrigin: "50% 100%", duration: 2.8, ease: "sine.inOut",
    }, 0)
    .from(find(".cart-steam"), {
      y: 8, opacity: 0, duration: 1.2, repeat: 2, yoyo: true, ease: "sine.inOut",
    }, 0.9);
}

function countRating(score: HTMLElement) {
  const rating = score.dataset.rating!;
  const counter = { value: 0 };
  gsap.to(counter, {
    value: Number(rating.replace(",", ".")),
    duration: 1,
    ease: "power2.out",
    onUpdate: () => { score.textContent = counter.value.toFixed(1).replace(".", ","); },
  });
}

function revealSection(target: Element) {
  if (target.matches(".story-image")) return revealCart(target);
  if (target.matches(".visit-map, .gallery")) {
    gsap.fromTo(target.matches(".gallery") ? target.children : target,
      { clipPath: "inset(0 0 100% 0 round 4px)" },
      { clipPath: "inset(0 0 0% 0 round 4px)", stagger: 0.12, duration: 0.95, ease: "power3.inOut", clearProps: "clipPath" });
    return;
  }
  if (target.matches(".product-grid")) {
    gsap.from(target.querySelectorAll(".menu-art > *"), {
      drawSVG: "0%", stagger: 0.032, duration: 0.75, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset",
    });
  }
  const score = target.querySelector<HTMLElement>("[data-rating]");
  if (score) countRating(score);
  if (target.matches(".footer-bottom")) {
    gsap.fromTo(target, { "--rule-scale": 0 }, { "--rule-scale": 1, duration: 1, ease: "power3.out" });
  }

  gsap.from(target.children, {
    y: 22, opacity: 0, duration: 0.75, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity",
  });
}

export function usePageMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const reveal = context.add("reveal", revealSection);
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          reveal(target);
        }
      });
      element.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
      return () => {
        observer.disconnect();
        const score = element.querySelector<HTMLElement>("[data-rating]");
        if (score) score.textContent = score.dataset.rating!;
      };
    });
    return () => media.revert();
  }, [root]);
}
