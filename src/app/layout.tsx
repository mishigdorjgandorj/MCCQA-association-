import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PublicChrome from "@/components/PublicChrome";
import { productCountLabel } from "@/lib/product-catalog";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const fraunces = Playfair_Display({
  variable: "--font-fraunces",
  subsets: ["latin", "cyrillic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mccqa.mn";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MCCQA — Барилгын мэдлэгийн дэд бүтэц",
    template: "%s · MCCQA",
  },
  description:
    "Монголын барилгын салбарын нэр томьёо, ангилал, стандарт, техникийн шаардлага, гэрээ, гүйцэтгэлийг нэг логикт холбосон AI суурьтай платформ.",
  keywords: [
    "MCCQA",
    "барилгын мэдлэг",
    "construction knowledge",
    "Mongolia AEC",
    "техникийн шаардлага боловсруулах систем",
    "construction AI",
  ],
  authors: [{ name: "MCCQA" }],
  openGraph: {
    type: "website",
    locale: "mn_MN",
    url: SITE_URL,
    siteName: "MCCQA",
    title: "MCCQA — Барилгын мэдлэгийн дэд бүтэц",
    description:
      `Барилгын салбарын мэдлэгийг нэг граф дотор. 3 давхарга, ${productCountLabel} бүтээгдэхүүн, үе шаттай хөгжил.`,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "MCCQA — Мэдлэгийн дэд бүтэц",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MCCQA — Барилгын мэдлэгийн дэд бүтэц",
    description:
      "Барилгын салбарын мэдлэгийг нэг граф дотор. Үе шаттай хөгжил.",
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
