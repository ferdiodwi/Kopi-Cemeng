"use client";

import { createContext, createElement, useContext, useMemo, type ReactNode } from "react";
import type * as Defaults from "./defaults";
import { mediaKeys } from "./media";
import { anchorSections } from "./section-links";

type Copy = {
  "text_cerita_kami": string;
  "text_berawal_dari": string;
  "text_gerobak_jilupat": string;
  "text_pada_2021_sepasang_perantau_asal_banyuwangi_m": string;
  "text_dari_gerobak_itu_tumbuh_kopi_cemeng_lare_osin": string;
  "text_suasana_galeri_ilustrasi": string;
  "text_di_sela": string;
  "text_obrolan": string;
  "label_galeri_ilustrasi": string;
  "label_tutup_galeri": string;
  "label_gambar_sebelumnya": string;
  "label_gambar_berikutnya": string;
  "text_menu_angkringan": string;
  "text_teman": string;
  "text_ngobrol_malam": string;
  "label_kategori_menu": string;
  "text_untuk_menu_dan_harga_hari_ini": string;
  "text_hubungi_angkringan": string;
  "text_value": string;
  "label_tutup_detail_menu": string;
  "text_value_2": string;
  "text_tanya_harga_dan_stok": string;
  "text_kembali_ke_menu": string;
  "text_sempusari_jember": string;
  "text_mampir_ke": string;
  "text_kopi_cemeng": string;
  "text_buka_google_maps": string;
  "text_jl_hayam_wuruk_sempusari": string;
  "label_lokasi_angkringan_kopi_cemeng_lare_osing_di_g": string;
  "text_alamat": string;
  "text_jam_buka": string;
  "text_sempusari_kaliwates_jember": string;
  "text_angkringan_lare_osing_jember": string;
  "label_navigasi_bawah": string;
  "text_pilihan_menu": string;
  "text_lokasi_jam_buka": string;
  "text_ulasan_pengunjung": string;
  "text_suasana": string;
  "text_2026_kopi_cemeng_lare_osing": string;
  "text_ke_atas": string;
  "label_ilustrasi_secangkir_kopi_dalam_cangkir_kerami": string;
  "text_angkringan_kopi_cemeng_lare_osing": string;
  "text_ngopi": string;
  "text_santai": string;
  "text_cerita": string;
  "text_sampai": string;
  "text_larut": string;
  "text_singgah_di_sempusari_jember_rehat_dari_hari_y": string;
  "text_lihat_menu": string;
  "text_lokasi_kami": string;
  "label_navigasi_utama": string;
  "label_pesan_sekarang_lewat_whatsapp": string;
  "text_pesan": string;
  "text_sekarang": string;
  "text_dari_5": string;
  "text_5": string;
  "text_ulasan_di_google_maps": string;
  "text_baca_ulasan": string;
  "text_telepon": string;
  "label_ilustrasi_gerobak_angkringan_di_bawah_cahaya_": string;
  "text_kopi": string;
  "text_cemeng": string;
  "text_lewati_ke_konten_utama": string;
  "ui_pengunjung_duduk_di_bawah_cahaya_lampu_gantun": string;
  "ui_air_panas_dituang_perlahan_ke_saringan_kopi": string;
  "ui_secangkir_kopi_susu_dengan_motif_daun": string;
  "ui_perbesar_gambar": string;
  "ui_cari_menu": string;
  "ui_menu_kosong": string;
  "ui_reset_menu": string;
  "ui_pesan_menu": string;
  "ui_pesan_produk": string;
  "ui_semua": string;
  "ui_kopi": string;
  "ui_minuman": string;
  "ui_makanan": string;
  "ui_lihat_detail": string;
  "ui_tutup_navigasi": string;
  "ui_buka_navigasi": string;
};
type ContentData = typeof Defaults & { menuGroups: Defaults.MenuGroup[]; products: Defaults.Product[] };
export type ContentSection = { id?: string };
export type ContentBlock = { id?: string; extra?: Record<string, unknown> | null };
type Content = ContentData & { copy: Copy; asset: (source: string) => string; resolveHref: (href: string) => string | null; dataSlot: (source: object | null | undefined, key: string) => Record<string, string>; copySlot: (key: keyof Copy) => Record<string, string>; imageSlot: (source: string, value: string) => Record<string, string> };
const ContentContext = createContext<Content | null>(null);

function decode(value: unknown, locations: WeakMap<object, string>, trail: string): unknown {
  if (Array.isArray(value)) {
    const result = value.map((child, index) => decode(child, locations, trail + "." + index));
    locations.set(result, trail);
    return result;
  }
  if (value && typeof value === "object") {
    const result = Object.fromEntries(Object.entries(value).map(([key, child]) => [key.startsWith("__local_") ? key.slice(8) : key, decode(child, locations, trail + "." + key)]));
    locations.set(result, trail);
    return result;
  }
  if (typeof value === "string" && /\.(price|seats)$/.test(trail)) {
    const raw = value.trim();
    const amount = /^(?:Rp\s*)?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/i.test(raw)
      ? raw.replace(/^Rp\s*/i, "").replace(/\./g, "").replace(",", ".")
      : raw.replace(/^Rp\s*/i, "").replace(",", ".");
    if (/^\d+(?:\.\d+)?$/.test(amount)) return Number(amount);
    if (trail.endsWith(".price")) return null;
  }
  return value;
}

export function LandingContentProvider({ section, block, children }: { section?: ContentSection; block: ContentBlock; children: ReactNode }) {
  const sectionId = section?.id;
  const blockId = block.id;
  const extra = block.extra;
  const value = useMemo(() => {
    const locations = new WeakMap<object, string>();
    const data = decode(extra?.data, locations, "data") as ContentData;
    const assets = (extra?.assets ?? {}) as Record<string, string>;
    const assetKey = (source: string) => Object.hasOwn(assets, source) ? source : mediaKeys[source];
    const copy = extra?.copy as Copy;
    function slot(extraPath: string, value: string): Record<string, string> {
      if (!sectionId || !blockId || !value) return {};
      return {
        "data-cms-slot": "true", "data-cms-section": sectionId,
        "data-cms-block": blockId, "data-cms-field": "extra",
        "data-cms-extra": extraPath, "data-cms-value": value,
      };
    }
    const structure = data as unknown as { pageLayout?: { key: string; is_active?: boolean }[]; site?: { pages?: { sections?: { type?: string; is_active?: boolean }[] }[] } };
    const sections = structure.pageLayout ?? structure.site?.pages?.flatMap(page => page.sections ?? []) ?? [];
    const active = new Map(sections.map(section => [
      "key" in section ? section.key : section.type,
      section.is_active !== false,
    ] as const));
    return { ...data, copy,
      resolveHref(href: string) {
        if (!href.startsWith("#")) return href;
        const anchor = href.slice(1), target = anchorSections[anchor];
        if (!target || active.get(target)) return href;
        return anchor === "home" || anchor === "beranda" ? "#main-content" : null;
      },
      dataSlot(source: object | null | undefined, key: string) {
        if (!source) return {};
        const location = locations.get(source);
        const value = (source as Record<string, unknown>)[key];
        if (!location || (typeof value !== "string" && typeof value !== "number")) return {};
        const field = ["id", "created_at", "updated_at"].includes(key) ? "__local_" + key : key;
        return slot(location + "." + field, String(value));
      },
      copySlot(key: keyof Copy) { return slot("copy." + key, copy[key]); },
      imageSlot(source: string, value: string) {
        const key = assetKey(source);
        return key ? slot("assets." + key, value) : {};
      },
      asset(source: string) {
        const key = assetKey(source);
        const url = (key && assets[key]) || source;
        return url.startsWith("assets/media/") ? "/" + url.slice("assets/media/".length) : url;
    } };
  }, [extra, blockId, sectionId]);
  return createElement(ContentContext.Provider, { value }, children);
}

export function useLandingContent() {
  const value = useContext(ContentContext);
  if (!value) throw new Error("Landing content provider is missing.");
  return value;
}

type FieldValue<T, K extends keyof NonNullable<T>> = T extends null | undefined ? undefined : NonNullable<T>[K];

export function readField<T, K extends keyof NonNullable<T>>(source: T, key: K): FieldValue<T, K> {
  return source?.[key] as FieldValue<T, K>;
}
