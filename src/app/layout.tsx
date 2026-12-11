import type { Metadata } from "next";
import { Figtree, Fredoka } from "next/font/google";
import "./globals.css";

// Fredoka: arredondada como as letras da logo, para títulos. Figtree: texto corrido.
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HeyChat | Um WhatsApp para a empresa toda atender junto",
  description:
    "Um número de WhatsApp, várias pessoas atendendo, cada conversa no setor certo. Caixa de entrada do time, setores, respostas prontas, contatos e automações.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
