const orderMessage = "Halo Kopi Cemeng! ☕\nSaya ingin pesan. Boleh minta daftar menu dan harga hari ini?";

export const business = {
  name: "Angkringan Kopi Cemeng Lare Osing Banyuwangi",
  shortName: "Kopi Cemeng",
  address: "Jl. Hayam Wuruk, Mrapa, Sempusari, Kec. Kaliwates, Kabupaten Jember, Jawa Timur 68136",
  phone: "0852-3084-2427",
  phoneHref: "tel:+6285230842427",
  whatsappUrl: `https://wa.me/6285230842427?text=${encodeURIComponent(orderMessage)}`,
  hours: "18.00–02.30 WIB",
  days: "Setiap hari",
  mapsUrl: "https://www.google.com/maps?cid=7028829213413913528",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.1487228650394!2d113.65734239999999!3d-8.187769499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6918b81ae9bb3%3A0x618b6aede46cb3b8!2sAngkringan%20Kopi%20Cemeng%20Lare%20Osing%20Banyuwangi!5e0!3m2!1sid!2sid!4v1797299151722!5m2!1sid!2sid",
  rating: "4,9",
  reviewCount: 17,
  listingChecked: "Desember 2026",
};

export type MenuCategory = "coffee" | "drinks" | "food";

export type Product = {
  id: string;
  name: string;
  categoryLabel: string;
  notes: string;
  price: number | null;
  category: MenuCategory;
};

export const products: Product[] = [
  {
    id: "espresso",
    name: "Espresso",
    categoryLabel: "Kopi",
    notes: "Kopi pekat dalam cangkir kecil. Cocok kalau kamu suka rasa kopi yang kuat.",
    price: null,
    category: "coffee",
  },
  {
    id: "joshua",
    name: "Joshua",
    categoryLabel: "Minuman",
    notes: "Pilihan minuman selain kopi. Tanyakan racikan Joshua malam ini langsung ke angkringan.",
    price: null,
    category: "drinks",
  },
  {
    id: "soto",
    name: "Soto",
    categoryLabel: "Makanan",
    notes: "Semangkuk soto hangat untuk mengisi perut saat mampir selepas petang.",
    price: null,
    category: "food",
  },
];

export const navigation = [
  { label: "Beranda", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Cerita Kami", href: "#about" },
  { label: "Suasana", href: "#suasana" },
  { label: "Lokasi", href: "#visit" },
];

export const pageLayout: { key: string; is_active: boolean; order: number }[] = [
  {
    "key": "hero",
    "is_active": true,
    "order": 0
  },
  {
    "key": "collection",
    "is_active": true,
    "order": 1
  },
  {
    "key": "about",
    "is_active": true,
    "order": 2
  },
  {
    "key": "atmosphere",
    "is_active": true,
    "order": 3
  },
  {
    "key": "testimonials",
    "is_active": true,
    "order": 4
  },
  {
    "key": "contact",
    "is_active": true,
    "order": 5
  }
];
