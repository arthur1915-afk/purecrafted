import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://purecrafted.com"),
  title: {
    default: "Pure Crafted | Curated Wines & Belgian Beers",
    template: "%s | Pure Crafted"
  },
  description: "Discover curated wines and Belgian beers from Pure Crafted Malaysia. Explore our wine catalogue, grape guide and retail and trade enquiries.",
  applicationName: "Pure Crafted",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg"
  },
  openGraph: {
    type: "website",
    siteName: "Pure Crafted",
    title: "Pure Crafted | Curated Wines & Belgian Beers",
    description: "Curated wines and Belgian beers for retail and trade in Malaysia.",
    url: "https://purecrafted.com"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
