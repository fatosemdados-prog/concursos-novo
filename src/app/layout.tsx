import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script"; 
import Header from "@/components/Header";
import Footer from "@/components/Footer"; // Importando o Footer
import CookieBanner from "@/components/CookieBanner"; // Importando o Aviso de Cookies

export const metadata: Metadata = {
  title: "Portal Clube do Concurseiro",
  description: "Carreira, educação e investimentos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <head>
        {/* O SCRIPT DO GOOGLE ADSENSE VAI AQUI */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1488314126637417" 
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body>
        {/* O CABEÇALHO GLOBAL ENTRA AQUI, ANTES DE QUALQUER CONTEÚDO */}
        <Header />
        
        {/* AQUI É ONDE AS PÁGINAS (HOME, NOTÍCIAS, ETC) SÃO RENDERIZADAS */}
        {/* Adicionei a classe min-h-screen para empurrar o Footer sempre para o final da tela */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* O RODAPÉ GLOBAL ENTRA AQUI, APÓS O CONTEÚDO */}
        <Footer />

        {/* O AVISO DE COOKIES ENTRA AQUI (Ele ficará fixo na base da tela) */}
        <CookieBanner />
      </body>
    </html>
  );
}