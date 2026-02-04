import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Default fallback values
const defaultMetadata = {
  storeName: "Minha Loja",
  tagline: "Sua loja online",
  description: "Sua loja online com os melhores produtos e preços.",
  keywords: ["loja", "online", "produtos", "compras"],
  locale: "pt_AO",
  url: "https://example.com",
};

// Fetch settings from API with fallback
async function getStoreSettings() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
    const res = await fetch(`${apiUrl}/settings`, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch {
    // If API is unavailable, return null to use fallbacks
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getStoreSettings();

  // Use settings if available, otherwise use defaults
  const storeName = settings?.identity?.name || defaultMetadata.storeName;
  const tagline = settings?.identity?.tagline || defaultMetadata.tagline;
  const description = settings?.identity?.description || defaultMetadata.description;
  const keywords = settings?.seo?.keywords?.split(',').map((k: string) => k.trim()) || defaultMetadata.keywords;
  const locale = settings?.localization?.language === 'pt-BR' ? 'pt_BR' : 'pt_AO';

  return {
    title: {
      default: `${storeName} - ${tagline}`,
      template: `%s | ${storeName}`,
    },
    description,
    keywords: [...keywords, storeName.toLowerCase()],
    authors: [{ name: storeName }],
    creator: storeName,
    openGraph: {
      type: "website",
      locale,
      url: defaultMetadata.url,
      siteName: storeName,
      title: `${storeName} - ${tagline}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${storeName} - ${tagline}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
