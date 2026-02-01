import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Cassilo Sport - Artigos Esportivos",
    template: "%s | Cassilo Sport",
  },
  description: "Sua loja online de artigos esportivos. Qualidade, variedade e os melhores preços para você praticar seu esporte favorito.",
  keywords: ["esporte", "tênis", "roupas esportivas", "futebol", "running", "fitness", "cassilo sport"],
  authors: [{ name: "Cassilo Sport" }],
  creator: "Cassilo Sport",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://cassilosport.com",
    siteName: "Cassilo Sport",
    title: "Cassilo Sport - Artigos Esportivos",
    description: "Sua loja online de artigos esportivos. Qualidade, variedade e os melhores preços.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cassilo Sport - Artigos Esportivos",
    description: "Sua loja online de artigos esportivos.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
