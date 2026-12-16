"use client";

import { ArrowUpRight, Phone, X } from "lucide-react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { useLayoutEffect, useRef, useState } from "react";
import { business, products, type MenuCategory, type Product } from "../content/site";
import { formatPrice } from "../lib/format-price";
import { MenuArt } from "../ui/MenuArt";

gsap.registerPlugin(Flip);

const categories = [
  { id: "all", label: "Semua" },
  { id: "coffee", label: "Kopi" },
  { id: "drinks", label: "Minuman" },
  { id: "food", label: "Makanan" },
] as const;

export function Collection() {
  const [category, setCategory] = useState<"all" | MenuCategory>("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const visibleProducts = category === "all" ? products : products.filter((product) => product.category === category);

  function filter(next: typeof category) {
    if (next === category) return;
    if (grid.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      previous.current = Flip.getState(grid.current.children);
    }
    setCategory(next);
  }

  useLayoutEffect(() => {
    if (!previous.current || !grid.current) return;
    const animation = Flip.from(previous.current, {
      targets: grid.current.children,
      duration: 0.45,
      ease: "power3.out",
      onEnter: (cards) => gsap.from(cards, {
        opacity: 0, scale: 0.95, duration: 0.36, stagger: 0.06, clearProps: "opacity,transform",
      }),
    });
    previous.current = null;
    return () => { animation.progress(1).kill(); };
  }, [category]);

  function showProduct(product: Product) {
    setSelected(product);
    dialogRef.current?.showModal();
  }

  return (
    <section className="wrap section collection" id="menu" aria-labelledby="collection-heading">
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow">Menu angkringan</p>
          <h2 id="collection-heading">Teman <em>ngobrol malam.</em></h2>
        </div>
        <div className="categories" role="group" aria-label="Kategori menu">
          {categories.map(({ id, label }) => (
            <button type="button" key={id} data-category={id}
              aria-pressed={category === id} onClick={() => filter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="product-grid" ref={grid} aria-live="polite" aria-atomic="true" data-reveal>
        {visibleProducts.map((product) => (
          <button className="product-card" type="button" key={product.id} aria-haspopup="dialog"
            onClick={() => showProduct(product)} aria-label={`Lihat detail ${product.name}`}>
            <MenuArt category={product.category} />
            <div className="product-copy">
              <p>{product.categoryLabel}</p>
              <h3>{product.name}</h3>
              {product.price !== null && <strong>{formatPrice(product.price)}</strong>}
            </div>
            <ArrowUpRight className="product-arrow" size={19} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="content-note">Untuk menu dan harga hari ini, <a href={business.phoneHref} className="phone-link">hubungi angkringan</a>.</p>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby="product-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="product-dialog-inner">
          <button className="dialog-close" type="button" aria-label="Tutup detail menu" onClick={() => dialogRef.current?.close()}><X size={22} /></button>
          {selected && (
            <div className="dialog-copy">
              <MenuArt category={selected.category} />
              <p className="eyebrow">{selected.categoryLabel}</p>
              <h2 id="product-dialog-title">{selected.name}</h2>
              <p>{selected.notes}</p>
              {selected.price !== null && <strong>{formatPrice(selected.price)}</strong>}
              <p className="dialog-hours">{business.days}, {business.hours}</p>
              <a className="button menu-contact" href={business.phoneHref}>
                <Phone size={16} aria-hidden="true" />Tanya harga dan stok
              </a>
              <button type="button" className="text-link" onClick={() => dialogRef.current?.close()}>Kembali ke menu</button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
