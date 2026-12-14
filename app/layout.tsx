import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Impulso Digital · Sistemas de generación de clientes para empresas de servicios",
  description:
    "Captamos y convertimos leads para empresas de servicios. Sistemas de ventas, campañas de Google Ads y sitios web optimizados para resultados.",
  keywords: [
    "agencia marketing digital",
    "google ads pymes",
    "generación de leads",
    "sitios web profesionales",
    "embudo de ventas",
  ],
  openGraph: {
    title: "Impulso Digital",
    description: "Sistemas de generación de clientes para empresas de servicios.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={manrope.variable}>
      <body className="bg-white text-ink-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
