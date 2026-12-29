import type { Metadata, Viewport } from "next";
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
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
