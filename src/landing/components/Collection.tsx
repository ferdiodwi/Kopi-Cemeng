"use client";

import { ArrowRight, Coffee, GlassWater, Soup, Utensils, X } from "lucide-react";
import { useRef, useState } from "react";
import { business, products, type MenuCategory, type Product } from "../content/site";
import { formatPrice } from "../lib/format-price";
import { MenuArt } from "../ui/MenuArt";

type Category = "all" | MenuCategory;

const categories = [
  { id: "all", label: "Semua menu", icon: Utensils },
  { id: "coffee", label: "Kopi", icon: Coffee },
  { id: "drinks", label: "Minuman", icon: GlassWater },
  { id: "food", label: "Makanan", icon: Soup },
] as const;

export function Collection() {
  const [category, setCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleProducts = category === "all" ? products : products.filter((product) => product.category === category);

  function showProduct(product: Product) {
    setSelected(product);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <nav className="categories" aria-label="Kategori menu">
        {categories.map(({ id, label, icon: Icon }) => (
          <a href="#menu" key={id} data-category={id}
            aria-current={category === id ? "true" : undefined}
            onClick={() => setCategory(id)}>
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />{label}
          </a>
        ))}
      </nav>
      <div className="band collection-band">
        <section className="section collection" id="menu" aria-labelledby="collection-heading">
          <div className="section-heading-row" data-reveal>
            <div className="section-heading-copy">
              <p className="eyebrow">Teman nongkrong malam</p>
              <h2 id="collection-heading">Kopi, makanan, dan obrolan.</h2>
            </div>
            <button type="button" className="text-link" onClick={() => setCategory("all")}>Lihat semua menu</button>
          </div>
          <div className="product-grid" aria-live="polite" aria-atomic="true">
            {visibleProducts.map((product) => (
              <button className="product-card" type="button" key={product.id}
                onClick={() => showProduct(product)} aria-label={`Lihat menu ${product.name}`}>
                <div className="product-image"><MenuArt category={product.category} /></div>
                <div className="product-copy">
                  <p className="product-origin">{product.categoryLabel}</p>
                  <h3>{product.name}</h3>
                  <p className="product-notes">{product.notes}</p>
                  <div className="product-price-row">
                    <span>{product.price === null ? "Lihat detail" : formatPrice(product.price)}</span>
                    <span className="product-arrow"><ArrowRight size={16} aria-hidden="true" /></span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="content-note">Untuk pilihan menu hari ini dan harga, silakan tanyakan langsung di angkringan.</p>
        </section>
      </div>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby="product-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="product-dialog-inner">
          <button className="dialog-close" type="button" aria-label="Tutup detail menu" onClick={() => dialogRef.current?.close()}><X size={22} /></button>
          {selected && (
            <>
              <div className="dialog-image"><MenuArt category={selected.category} /></div>
              <div className="dialog-copy">
                <p className="eyebrow">{selected.categoryLabel}</p>
                <h2 id="product-dialog-title">{selected.name}</h2>
                <p>{selected.notes}</p>
                {selected.price !== null && <strong>{formatPrice(selected.price)}</strong>}
                <p className="content-note">Tanyakan ketersediaan dan harga hari ini langsung di angkringan atau melalui telepon.</p>
                <a className="button menu-contact" href={business.phoneHref}>Hubungi angkringan</a>
                <button type="button" className="text-link" onClick={() => dialogRef.current?.close()}>Kembali ke menu</button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
