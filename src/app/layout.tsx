import type { Metadata } from "next";
import { Instrument_Sans, Open_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";
import { Traduzir } from "@/features/idioma/components/traduzir";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BENEFICIIS",
    template: "%s | BENEFICIIS",
  },
  description:
    "Ferramentas que Geram Benefícios Logísticos e Eficiência Econômica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${instrumentSans.variable} ${openSans.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="absolute -top-20 left-4 z-40 rounded-md bg-primaria px-espaco-4 py-espaco-2 text-sobre-primaria no-underline focus:top-3"
        >
          <Traduzir>Pular para o conteúdo</Traduzir>
        </a>
        <Header />
        <main id="conteudo" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
