import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { canonicalUrl, siteUrl } from "@/lib/seo";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-poppins-family',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saint Joseph School of Fairview Inc.",
    template: "%s | SJSFI",
  },
  description: "Official website of Saint Joseph School of Fairview Inc. in North Fairview, Quezon City.",
  verification: {
    google: 'qA2IY2_tl-OPqrXz_Zhfelo8kH0cN9oyTNz-2GHWzUk',
  },
  openGraph: {
    title: "Saint Joseph School of Fairview Inc.",
    description: "Official website of Saint Joseph School of Fairview Inc. in North Fairview, Quezon City.",
    url: siteUrl,
    siteName: "Saint Joseph School of Fairview Inc.",
    images: [
      {
        url: "/assets/school-logo.webp",
        width: 1200,
        height: 630,
        alt: "Saint Joseph School of Fairview Inc. logo",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Saint Joseph School of Fairview Inc.",
    alternateName: ["SJSFI", "Saint Joseph School of Fairview"],
    url: canonicalUrl("/"),
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${poppins.variable} min-h-screen font-sans antialiased`}>
        {children}
        <Toaster position="top-right" />
        <SpeedInsights />
      </body>
    </html>
  );
}