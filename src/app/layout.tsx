import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { TrackingScripts } from "@/components/TrackingScripts";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#110909",
};

export const metadata: Metadata = {
  title: "Bodyincision | Programa Paciente Modelo — Estética Corporal",
  description:
    "Participe da seleção de pacientes modelo da Bodyincision e tenha acesso à possibilidade de realizar tratamentos estéticos corporais em condições diferenciadas, mediante avaliação individualizada.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Bodyincision | Programa Paciente Modelo",
    description:
      "Seu próximo passo para transformar o contorno do seu corpo começa aqui. Candidate-se ao processo de seleção da Bodyincision.",
    type: "website",
    locale: "pt_BR",
    siteName: "Bodyincision",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-espresso text-ink selection:bg-burgundy selection:text-white">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <TrackingScripts />
        {children}
      </body>
    </html>
  );
}
