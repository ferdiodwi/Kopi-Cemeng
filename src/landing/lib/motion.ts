"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";

function revealCart(scene: Element) {
  const find = gsap.utils.selector(scene);
  const travel = 450;
  const wheelRadius = 45;
  const roll = { duration: 1.6, ease: "power2.inOut" };
  return gsap.timeline({ defaults: { ease: "power2.out" } })
    .from(find(".cart-sunset"), { opacity: 1, duration: 1.8, ease: "sine.inOut" }, 0)
    .from(find(".cart-clouds"), { x: -90, duration: 3.5 }, 0)
    .from(find(".cart-moon"), { y: 130, x: 65, duration: 2.1 }, 0.25)
    .from(find(".cart-stars"), { opacity: 0, duration: 1 }, 0.85)
    .from(find(".cart-body"), { x: -travel, ...roll }, 0)
    .from(find(".cart-wheel"), {
      rotation: -(travel / wheelRadius) * 180 / Math.PI, transformOrigin: "50% 50%", ...roll,
    }, 0)
    .from(find(".cart-benches"), { y: 110, duration: 0.65, ease: "back.out(1.4)" }, 1)
    .from(find(".cart-lamp"), { opacity: 0, stagger: 0.24, duration: 0.48 }, 1.38)
    .from(find(".cart-palms"), {
      skewX: -5, transformOrigin: "50% 100%", duration: 2.8, ease: "sine.inOut",
    }, 0)
    .from(find(".cart-steam"), {
      y: 8, opacity: 0, duration: 1.2, repeat: 2, yoyo: true, ease: "sine.inOut",
    }, 1.6)
    .from(find(".firefly"), {
      opacity: 0, x: -20, y: 45, stagger: 0.16, duration: 1.6, ease: "sine.inOut",
    }, 1.65);
}

function unfoldGallery(gallery: Element) {
  const [center, left, right] = gallery.children;
  const mobile = window.matchMedia("(max-width: 680px)").matches;
  const timeline = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" } });
  timeline.from(center, { scale: 0.68, rotation: -6, y: 64, opacity: 0, duration: 1.05 });
  timeline.from([left, right], {
    xPercent: (i) => (i ? -1 : 1) * (mobile ? 50 : 104),
    yPercent: mobile ? -70 : 0,
    rotation: (i) => i ? -12 : 12, scale: 0.8, opacity: 0,
    stagger: 0.1, duration: 1.15, ease: "power3.inOut",
  }, 0.12);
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
  if (target.matches(".gallery")) return unfoldGallery(target);
  if (target.matches(".visit-map")) {
    gsap.fromTo(target,
      { clipPath: "circle(0% at 50% 50%)" },
      { clipPath: "circle(75% at 50% 50%)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" });
    return;
  }
  if (target.matches(".product-grid")) {
    target.classList.add("is-revealed");
    return;
  }
  if (target.matches(".section-heading-row")) {
    gsap.from(target.children, {
      opacity: 0, stagger: 0.075, duration: 0.48, ease: "power2.out", clearProps: "opacity",
    });
    return;
  }
  const score = target.querySelector<HTMLElement>("[data-rating]");
  if (score) countRating(score);
  if (target.matches(".footer-bottom")) {
    gsap.fromTo(target, { "--rule-scale": 0 }, { "--rule-scale": 1, duration: 1, ease: "power3.out" });
  }

  gsap.from(target.children, {
    y: 42, opacity: 0, duration: 0.92, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity",
  });
}

export function useLandingMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const reveal = context.add("reveal", revealSection);
      const scene = element.querySelector(".story-image");
      const cart = scene && revealCart(scene).pause(0);
      let replay = true;
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          if (target === scene && cart) {
            if (!isIntersecting) replay = true;
            else if (replay && intersectionRatio >= 0.15) {
              cart.restart();
              replay = false;
            }
            continue;
          }
          if (!isIntersecting) continue;
          observer.unobserve(target);
          reveal(target);
        }
      }, { threshold: [0, 0.15] });
      element.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
      return () => {
        observer.disconnect();
        element.querySelector(".product-grid")?.classList.remove("is-revealed");
        const score = element.querySelector<HTMLElement>("[data-rating]");
        if (score) score.textContent = score.dataset.rating!;
      };
    });
    return () => media.revert();
  }, [root]);
}
