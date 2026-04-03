import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Calendario Intercultural | Santo Domingo",
  description: "Descubre la riqueza cultural de Santo Domingo. Guía semanal de actividades, tradiciones e intercambio intercultural.",
  keywords: ["Santo Domingo", "Calendario Intercultural", "Dominicana", "Eventos", "Cultura"],
  authors: [{ name: "Haniel Cruz" }],
  openGraph: {
    title: "Calendario Intercultural | Santo Domingo",
    description: "Semana de actividades interculturales en el corazón de la República Dominicana.",
    url: "https://calendario-intercultural-sdq.vercel.app",
    siteName: "Calendario Intercultural SDQ",
    images: [
      {
        url: "/og-image.png", // Next.js will look for this in public or app
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_DO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calendario Intercultural | Santo Domingo",
    description: "Actividades culturales y tradiciones en Santo Domingo.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
