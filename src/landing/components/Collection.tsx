"use client";
import { LandingLink } from "../lib/link";
import { fieldNames } from "../lib/field-names";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { useRef, useState } from "react";
import type { MenuCategory, Product } from "../lib/defaults";
import { formatPrice } from "../lib/format-price";
import { MenuArt } from "../ui/MenuArt";
export function Collection() {
    const { business, products, copy: pageCopy, copySlot, dataSlot } = useLandingContent();
    const categories = [
        { id: ui.key_all, label: pageCopy.ui_semua },
        { id: ui.key_coffee, label: pageCopy.ui_kopi },
        { id: ui.key_drinks, label: pageCopy.ui_minuman },
        { id: ui.key_food, label: pageCopy.ui_makanan },
    ] as const;
    const [category, setCategory] = useState<typeof ui.key_all | MenuCategory>(ui.key_all);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const selected = products.find(product => product.id === selectedId) ?? null;
    const dialogRef = useRef<HTMLDialogElement>(null);
    const visibleProducts = category === ui.key_all ? products : products.filter((product) => product.category === category);
    function showProduct(product: Product) {
        setSelectedId(product.id);
        dialogRef.current?.showModal();
    }
    return (<section className="wrap section collection" id="menu" aria-labelledby={ui.key_collection_heading}>
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow" {...copySlot(copyFields.text_menu_angkringan)}>{pageCopy.text_menu_angkringan}</p>
          <h2 id="collection-heading" {...copySlot(copyFields.text_teman)}>{pageCopy.text_teman}<em {...copySlot(copyFields.text_ngobrol_malam)}>{pageCopy.text_ngobrol_malam}</em></h2>
        </div>
        <div className="categories" role="group" aria-label={pageCopy.label_kategori_menu}>
          {categories.map(({ id, label }) => (<button type="button" key={id} data-category={id} aria-pressed={category === id} onClick={() => setCategory(id)}>
              {label}
            </button>))}
        </div>
      </div>
      <div className="product-grid" aria-live={ui.key_polite} aria-atomic={ui.key_true} data-reveal>
        {visibleProducts.map((product) => (<button className="product-card" type="button" key={(ui.key_value_2 + category + ui.key_value_4 + product.id + ui.key_value_2)} aria-haspopup={ui.key_dialog} onClick={() => showProduct(product)} aria-label={(pageCopy.ui_lihat_detail + product.name + ui.key_value_2)}>
            <MenuArt category={product.category}/>
            <div className="product-copy" {...dataSlot(product, fieldNames.price)}>
              <p {...dataSlot(product, fieldNames.categoryLabel)}>{product.categoryLabel}</p>
              <h3 {...dataSlot(product, fieldNames.name)}>{product.name}</h3>
              {product.price !== null && <strong {...dataSlot(product, fieldNames.price)}>{formatPrice(product.price)}</strong>}
            </div>
            <ArrowUpRight className="product-arrow" size={19} aria-hidden="true"/>
          </button>))}
      </div>
      <p className="content-note" {...copySlot(copyFields.text_untuk_menu_dan_harga_hari_ini)}>{pageCopy.text_untuk_menu_dan_harga_hari_ini}<LandingLink href={business.phoneHref} className="phone-link" {...copySlot(copyFields.text_hubungi_angkringan)}>{pageCopy.text_hubungi_angkringan}</LandingLink>{pageCopy.text_value}</p>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby={ui.key_product_dialog_title} onClick={(event) => {
            if (event.target === event.currentTarget)
                dialogRef.current?.close();
        }}>
        <div className="product-dialog-inner">
          <button className="dialog-close" type="button" aria-label={pageCopy.label_tutup_detail_menu} onClick={() => dialogRef.current?.close()}><X size={22}/></button>
          {selected && (<div className="dialog-copy" {...dataSlot(selected, fieldNames.price)}>
              <MenuArt category={selected.category}/>
              <p className="eyebrow" {...dataSlot(selected, fieldNames.categoryLabel)}>{selected.categoryLabel}</p>
              <h2 id="product-dialog-title" {...dataSlot(selected, fieldNames.name)}>{selected.name}</h2>
              <p {...dataSlot(selected, fieldNames.notes)}>{selected.notes}</p>
              {selected.price !== null && <strong {...dataSlot(selected, fieldNames.price)}>{formatPrice(selected.price)}</strong>}
              <p className="dialog-hours">{business.days}{pageCopy.text_value_2}{business.hours}</p>
              <LandingLink className="button menu-contact" href={business.phoneHref} {...copySlot(copyFields.text_tanya_harga_dan_stok)}>
                <Phone size={16} aria-hidden="true"/>{pageCopy.text_tanya_harga_dan_stok}</LandingLink>
              <button type="button" className="text-link" onClick={() => dialogRef.current?.close()} {...copySlot(copyFields.text_kembali_ke_menu)}>{pageCopy.text_kembali_ke_menu}</button>
            </div>)}
        </div>
      </dialog>
    </section>);
}
