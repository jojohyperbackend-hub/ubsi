import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "@/app/globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UBSI — Universitas Bina Sarana Informatika",
  description: "Cetak Talenta Digital Indonesia. 60+ Kampus, 35+ Program Studi, 25.000+ Mahasiswa aktif.",
  keywords: ["UBSI", "Universitas Bina Sarana Informatika", "BSI", "kampus IT", "kuliah informatika"],
  authors: [{ name: "Universitas Bina Sarana Informatika" }],
  metadataBase: new URL("https://bsi.ac.id"),
  openGraph: {
    title: "UBSI — Universitas Bina Sarana Informatika",
    description: "Cetak Talenta Digital Indonesia.",
    url: "https://bsi.ac.id",
    siteName: "UBSI",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UBSI — Universitas Bina Sarana Informatika",
    description: "Cetak Talenta Digital Indonesia.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${syne.variable} ${dmSans.variable}`}>
      <body className={`${dmSans.className} bg-[#06080F] text-[#F0F4FF] antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}