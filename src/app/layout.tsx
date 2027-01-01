import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";

// Self-hosted by Next.js: preloaded, font-display swap, no external
// stylesheet request blocking first paint.
const inter = Inter({ subsets: ["latin"], weight: ["400","500","600"], display: "swap", variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500","600","700"], style: ["normal","italic"], display: "swap", variable: "--font-serif" });
import "./globals.css";

export const metadata: Metadata = {
  title: "CardiGraphy — 3D Motion Cards for Every Occasion",
  description:
    "Create a 3D motion card of any type: sealed envelope opening, animated scenes, soft music, RSVP, QR passes and maps, shared by a simple link.",
  applicationName: "CardiGraphy",
  // No metadataBase/URL yet: the public domain is not decided, and a
  // guessed domain would send shared links to the wrong place.
  openGraph: {
    title: "CardiGraphy — 3D Motion Cards for Every Occasion",
    description:
      "A 3D motion card of any type, shared by one link: tap the sealed envelope and the card unfolds with music.",
    type: "website",
    siteName: "CardiGraphy",
  },
  twitter: {
    card: "summary",
    title: "CardiGraphy — 3D Motion Cards for Every Occasion",
    description:
      "A 3D motion card of any type, shared by one link: tap the sealed envelope and the card unfolds with music.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Matches the ivory page background so phone browser chrome blends in.
  themeColor: "#fbf7ec",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage-deep focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
