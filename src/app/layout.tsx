import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dijital Düğün Davetiyesi | e-düğün davetiyem",
    template: "%s | e-düğün davetiyem",
  },
  description:
    "Müzikli, animasyonlu dijital düğün davetiyesi. Tasarımınızı seçin, bilgilerinizi ekleyin, linkinizi paylaşın. WhatsApp üzerinden tek tıkla gönderin.",
  keywords: [
    "dijital davetiye",
    "düğün davetiyesi",
    "online davetiye",
    "WhatsApp davetiye",
    "dijital düğün davetiyesi",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "e-düğün davetiyem",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body suppressHydrationWarning className="min-h-dvh flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
