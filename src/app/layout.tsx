import type { Metadata } from "next";
import { Figtree, Fredoka } from "next/font/google";
import "./globals.css";

// Fredoka: arredondada como as letras da logo, para títulos. Figtree: texto corrido.
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HeyChat | Automação e IA no atendimento da sua empresa",
  description:
    "Implantamos automação e IA no atendimento pelo WhatsApp de médias e grandes empresas: diagnóstico, automações sob medida, treinamento do time e acompanhamento todo mês.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
