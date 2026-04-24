import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meridian | B2B Sales Intelligence Tools & Hiring Signals",
  description: "Meridian is the ultimate B2B sales intelligence tool. Use advanced b2b sales techniques and analytics to decode hiring signals and find deals months before the competition.",
  keywords: [
    "b2b sales techniques",
    "b2b sales tools",
    "b2b sales analytics",
    "b2b sales intelligence tools",
    "b2b sales prospecting techniques",
    "best b2b sales techniques",
    "b2b consultative sales techniques",
    "sales hiring signals",
    "hiring intent data",
    "ai powered sales intelligence platform",
    "sales intelligence tool",
    "linkedin sales navigator integration"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Meridian",
    "operatingSystem": "Web",
    "applicationCategory": "BusinessApplication",
    "description": "B2B sales intelligence tool that decodes hiring signals to find deals before the competition.",
    "offers": {
      "@type": "Offer",
      "price": "199.00",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "120"
    }
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
