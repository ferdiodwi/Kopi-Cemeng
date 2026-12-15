export const business = {
  name: "Angkringan Kopi Cemeng Lare Osing Banyuwangi",
  shortName: "Kopi Cemeng",
  address: "Jl. Hayam Wuruk, Mrapa, Sempusari, Kec. Kaliwates, Kabupaten Jember, Jawa Timur 68136",
  phone: "0822-3470-4684",
  phoneHref: "tel:+6282234704684",
  hours: "18.00–02.30 WIB",
  days: "Setiap hari",
  mapsUrl: "https://www.google.com/maps?cid=7028829213413913528",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.1487228650394!2d113.65734239999999!3d-8.187769499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6918b81ae9bb3%3A0x618b6aede46cb3b8!2sAngkringan%20Kopi%20Cemeng%20Lare%20Osing%20Banyuwangi!5e0!3m2!1sid!2sid!4v1797299151722!5m2!1sid!2sid",
  rating: "4,9",
  reviewCount: 17,
  listingChecked: "Desember 2026",
  historySource: "https://digilib.uinkhas.ac.id/31695/1/ACHI%20WILFA%20INAYAH_D20191152.pdf#page=73",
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
    notes: "Secangkir kopi untuk menemani jeda dan obrolan malam.",
    price: null,
    category: "coffee",
  },
  {
    id: "joshua",
    name: "Joshua",
    categoryLabel: "Minuman",
    notes: "Pilihan minuman untuk menemani waktu nongkrongmu.",
    price: null,
    category: "drinks",
  },
  {
    id: "soto",
    name: "Soto",
    categoryLabel: "Makanan",
    notes: "Teman makan saat singgah di angkringan malam ini.",
    price: null,
    category: "food",
  },
];

export const navigation = [
  { label: "Beranda", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Cerita", href: "#about" },
  { label: "Lokasi", href: "#visit" },
];

export const eveningSteps = [
  {
    number: "01",
    title: "Mampir selepas petang",
    description: "Mulai pukul 18.00 WIB, singgah setelah aktivitas seharian atau sebelum melanjutkan malam.",
  },
  {
    number: "02",
    title: "Pilih teman ngobrolmu",
    description: "Kopi, minuman, atau makanan. Tanyakan pilihan menu dan harga hari ini langsung di angkringan.",
  },
  {
    number: "03",
    title: "Nikmati sampai larut",
    description: "Duduk sebentar dan lanjutkan cerita. Kopi Cemeng buka hingga pukul 02.30 WIB.",
  },
];
