import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CedarForm — Preneed Planning Inquiry Forms for Funeral Homes",
  description:
    "A dignified, embeddable preneed inquiry form that captures planning intent and routes structured leads directly to your preneed counselor. Two lines of code. Works on any website.",
  openGraph: {
    title: "CedarForm — Preneed Planning Inquiry Forms for Funeral Homes",
    description:
      "Capture preneed planning interest from your website visitors with a dignified 6-question form. Structured lead emails sent automatically to your counselor.",
    type: "website",
    url: "https://cedarform.vercel.app",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "CedarForm — Preneed Planning Inquiry Forms",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CedarForm — Preneed Planning Inquiry Forms",
    description: "A dignified embeddable form that captures preneed planning intent. Two lines of code.",
    images: ["/og-image.svg"],
  },
  metadataBase: new URL("https://cedarform.vercel.app"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
