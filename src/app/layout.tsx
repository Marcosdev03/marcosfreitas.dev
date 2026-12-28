import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/sections";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: "Marcos Freitas Dev | Engenharia de Software", template: "%s | Marcos Freitas Dev" },
  description: profile.introduction,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "pt_BR", url: profile.site, siteName: profile.brand,
    title: "Marcos Freitas Dev | Engenharia de Software", description: profile.introduction,
  },
  twitter: {
    card: "summary_large_image", title: "Marcos Freitas Dev | Engenharia de Software",
    description: profile.introduction,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body id="topo">
        <Providers>
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
