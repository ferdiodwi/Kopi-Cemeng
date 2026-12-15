import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./tailwind.css";
import "./globals.css";
import "../landing/styles.css";

export const metadata: Metadata = {
  title: "Angkringan Kopi Cemeng Lare Osing | Jember",
  description: "Ngopi santai, cerita sampai larut di Angkringan Kopi Cemeng Lare Osing. Jl. Hayam Wuruk, Sempusari, Jember. Buka setiap hari 18.00–02.30 WIB.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
