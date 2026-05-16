import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://patterns-of-place.com"),
  title: {
    default: "Patterns of Place",
    template: "%s | Patterns of Place",
  },
  description:
    "Twenty-one patterns from the people who have studied how buildings, neighborhoods, and cities make humans feel alive.",
  openGraph: {
    title: "Patterns of Place",
    description:
      "A visual pattern library for human flourishing through environmental design.",
    type: "website",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patterns of Place",
    description:
      "A visual pattern library for human flourishing through environmental design.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        {/* TODO: Replace with real Plausible domain on deploy */}
        <script
          defer
          data-domain="patterns-of-place.com"
          src="https://plausible.io/js/script.js"
        />
      </head>
      <body className="bg-cream text-ink antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
