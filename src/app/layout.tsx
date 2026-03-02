import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BuscaCRECI — Consulta de Corretores e Imobiliárias",
    template: "%s | BuscaCRECI",
  },
  description:
    "Consulte informações de registro de corretores e imobiliárias em todo o Brasil. Simples, rápido e gratuito. API Open Source.",
  keywords: [
    "CRECI",
    "Consulta CRECI",
    "Corretor de imóveis",
    "Imobiliária",
    "Registro CRECI",
    "Verificar CRECI",
    "CRECI ativo",
    "Busca corretor",
  ],
  authors: [{ name: "BuscaCRECI" }],
  creator: "BuscaCRECI",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://buscacreci.com.br",
    siteName: "BuscaCRECI",
    title: "BuscaCRECI — Consulta de Corretores e Imobiliárias",
    description:
      "Consulte informações de registro de corretores e imobiliárias no Brasil de forma simples e rápida.",
    images: [
      {
        url: "https://buscacreci.com.br/og-image.png",
        width: 1200,
        height: 630,
        alt: "BuscaCRECI - Consulta de Corretores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BuscaCRECI — Consulta de Corretores e Imobiliárias",
    description:
      "Consulte informações de registro de corretores e imobiliárias no Brasil.",
    images: ["https://buscacreci.com.br/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://buscacreci.com.br"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WBS7KKXYNZ"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WBS7KKXYNZ');
          `}
        </Script>

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "BuscaCRECI",
              url: "https://buscacreci.com.br",
              description:
                "Consulta de registro de corretores de imóveis e imobiliárias no Brasil.",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "BRL",
              },
            }),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
