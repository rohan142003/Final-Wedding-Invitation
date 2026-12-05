
import "./globals.css";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const siteUrl =
  "https://vishal-sahana-wedding-invitation.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: "And so, our forever begins...",

  description:
    "A little surprise awaits you. Tap to unfold your invitation.",

  openGraph: {
    title: "And so, our forever begins...",
    description:
      "A little surprise awaits you. Tap to unfold your invitation.",
    url: siteUrl,
    siteName: "Vishal & Sahana Wedding Invitation",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/og-photo.jpeg`,
        type: "image/jpeg",
        alt: "Vishal & Sahana Wedding Invitation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "And so, our forever begins...",
    description:
      "A little surprise awaits you. Tap to unfold your invitation.",
    images: [`${siteUrl}/og-photo.jpeg`],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${greatVibes.variable} ${jost.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
