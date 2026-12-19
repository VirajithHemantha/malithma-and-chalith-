import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { invitation } from "./data";
import "./globals.css";

// Fonts are self-hosted from app/fonts so builds never depend on downloading from Google Fonts.
const cinzel = localFont({
  src: [
    { path: "./fonts/cinzel-decorative-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cinzel-decorative-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cinzel-decorative",
});
const mea = localFont({ src: "./fonts/mea-culpa-400-normal.woff2", weight: "400", variable: "--font-mea" });
const montserrat = localFont({ src: "./fonts/montserrat-100-900-normal.woff2", weight: "100 900", variable: "--font-montserrat" });
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-400-600-normal.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/cormorant-garamond-400-600-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-sn-body",
});
const playfair = localFont({ src: "./fonts/playfair-display-400-600-normal.woff2", weight: "400 600", variable: "--font-serif" });
const marcellus = localFont({ src: "./fonts/marcellus-400-normal.woff2", weight: "400", variable: "--font-marcellus" });

export const metadata: Metadata = {
  title: `${invitation.bride} & ${invitation.groom} — Wedding Invitation`,
  description: `Join us for the wedding of ${invitation.bride} & ${invitation.groom} on ${invitation.dateLong}.`,
  openGraph: { images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#2B2927" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [cinzel, mea, montserrat, cormorant, playfair, marcellus].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} h-full antialiased`} style={{ scrollBehavior: "smooth" }}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
