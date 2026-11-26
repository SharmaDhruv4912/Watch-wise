import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Instrument_Serif } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Footer } from "@/components/footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";

const body = Barlow_Condensed({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const heading = Instrument_Serif({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://watchwise.in"),
  title: {
    default: "Watchwise India | Luxury Watch Guides, Finder and Consultation",
    template: "%s | Watchwise India",
  },
  description:
    "A premium Indian watch ecosystem for buying guides, reviews, recommendations, consultation, education, community and future resale.",
  keywords: [
    "best watches under 5000",
    "best automatic watches India",
    "luxury watches India",
    "watch guide India",
    "Seiko vs Citizen",
    "first luxury watch",
  ],
  openGraph: {
    title: "Watchwise India",
    description:
      "Editorial watch intelligence for Indian buyers, collectors and first-time luxury customers.",
    url: "https://watchwise.in",
    siteName: "Watchwise India",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Watchwise India",
    description: "Find, compare and buy the right watch in India.",
  },
};

export const viewport: Viewport = {
  themeColor: "#E3E8E3",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#004553",
          colorBackground: "#e3e8e3",
          colorForeground: "#004553",
          borderRadius: "1.25rem",
        },
      }}
    >
      <html
        lang="en-IN"
        className={`${body.variable} ${heading.variable} antialiased`}
      >
        <body>
          <SmoothScroll />
          <SiteNav />
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
