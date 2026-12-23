"use client";

import { ArrowUpRight, MessageCircle, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { useLandingContent } from "../lib/content";
import { copyFields } from "../lib/copy-fields";
import type { MenuCategory, Product } from "../lib/defaults";
import { fieldNames } from "../lib/field-names";
import { formatPrice } from "../lib/format-price";
import { LandingLink } from "../lib/link";
import { ui } from "../lib/ui";
import { MenuPhoto } from "../ui/MenuPhoto";
import { MenuArt } from "../ui/MenuArt";

export function Collection() {
  const { business, menuGroups, products, copy, copySlot, dataSlot } = useLandingContent();
  const categories = [
    { id: ui.key_all, label: copy.ui_semua },
    { id: ui.key_coffee, label: copy.ui_kopi },
    { id: ui.key_drinks, label: copy.ui_minuman },
    { id: ui.key_food, label: copy.ui_makanan },
  ] as const;
  const [category, setCategory] = useState<typeof ui.key_all | MenuCategory>(ui.key_all);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selected = products.find(product => product.id === selectedId);
  const selectedGroup = menuGroups.find(group => group.id === selected?.groupId);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const groups = menuGroups.map(group => {
    const items = products.filter(product => {
      if (product.groupId !== group.id) return false;
      if (category !== ui.key_all && category !== product.category) return false;
      const text = [product.name, group.label, product.notes].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    });
    return { group, items };
  }).filter(({ items }) => items.length > 0);

  function showProduct(product: Product) {
    setSelectedId(product.id);
    dialogRef.current?.showModal();
  }

  function orderUrl(product: Product) {
    const url = new URL(business.whatsappUrl);
    url.searchParams.set(ui.key_whatsapp_text, copy.ui_pesan_produk.replace(ui.key_menu_placeholder, () => product.name));
    return url.href;
  }

  return (
    <section className="wrap section collection" id="menu" aria-labelledby={ui.key_collection_heading}>
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow" {...copySlot(copyFields.text_menu_angkringan)}>{copy.text_menu_angkringan}</p>
          <h2 id="collection-heading" {...copySlot(copyFields.text_teman)}>{copy.text_teman}<em {...copySlot(copyFields.text_ngobrol_malam)}>{copy.text_ngobrol_malam}</em></h2>
        </div>
        <label className="menu-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label={copy.ui_cari_menu} placeholder={copy.ui_cari_menu}
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="categories" role="group" aria-label={copy.label_kategori_menu}>
        {categories.map(({ id, label }) => (
          <button type="button" key={id} data-category={id} aria-pressed={category === id} onClick={() => setCategory(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="product-grid" data-reveal data-searching={!!query.trim()}>
        {groups.map(({ group, items }) => (
          <div className="menu-group" key={category + group.id} data-group={group.id}>
            <div className="menu-group-heading">
              <h3 {...dataSlot(group, fieldNames.label)}>{group.label}</h3>
              <MenuPhoto group={group} />
            </div>
            {items.map(product => (
              <button className="product-card" type="button" key={product.id} aria-haspopup={ui.key_dialog}
                onClick={() => showProduct(product)}>
                <span className="product-copy">
                  <span {...dataSlot(product, fieldNames.name)}>{product.name}</span>
                  {product.notes && <small {...dataSlot(product, fieldNames.notes)}>{product.notes}</small>}
                </span>
                <span className="menu-leader" aria-hidden="true" />
                {product.price !== null && <strong {...dataSlot(product, fieldNames.price)}>{formatPrice(product.price)}</strong>}
                <ArrowUpRight className="product-arrow" size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        ))}
      </div>
      {groups.length === 0 && (
        <div className="menu-empty" role="status">
          <p {...copySlot(copyFields.ui_menu_kosong)}>{copy.ui_menu_kosong}</p>
          <button type="button" className="text-link" {...copySlot(copyFields.ui_reset_menu)} onClick={() => { setQuery(""); setCategory(ui.key_all); }}>
            {copy.ui_reset_menu}
          </button>
        </div>
      )}
      <p className="content-note" {...copySlot(copyFields.text_untuk_menu_dan_harga_hari_ini)}>
        {copy.text_untuk_menu_dan_harga_hari_ini}<LandingLink href={business.phoneHref} className="phone-link"
          {...copySlot(copyFields.text_hubungi_angkringan)}>{copy.text_hubungi_angkringan}</LandingLink>{copy.text_value}
      </p>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby={ui.key_product_dialog_title}
        onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="product-dialog-inner">
          <button className="dialog-close" type="button" aria-label={copy.label_tutup_detail_menu}
            onClick={() => dialogRef.current?.close()}><X size={22} /></button>
          {selected && (
            <div className="dialog-copy">
              <MenuArt category={selected.category} />
              {selectedGroup && <p className="eyebrow" {...dataSlot(selectedGroup, fieldNames.label)}>{selectedGroup.label}</p>}
              <h2 id="product-dialog-title" {...dataSlot(selected, fieldNames.name)}>{selected.name}</h2>
              {selected.notes && <p {...dataSlot(selected, fieldNames.notes)}>{selected.notes}</p>}
              {selected.price !== null && <strong {...dataSlot(selected, fieldNames.price)}>{formatPrice(selected.price)}</strong>}
              <p className="dialog-hours">{business.days}{copy.text_value_2}{business.hours}</p>
              <LandingLink className="button menu-contact" href={orderUrl(selected)} target="_blank" rel="noreferrer"
                {...copySlot(copyFields.ui_pesan_menu)}>
                <MessageCircle size={17} aria-hidden="true" />{copy.ui_pesan_menu}
              </LandingLink>
              <button type="button" className="text-link" onClick={() => dialogRef.current?.close()} {...copySlot(copyFields.text_kembali_ke_menu)}>
                {copy.text_kembali_ke_menu}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
