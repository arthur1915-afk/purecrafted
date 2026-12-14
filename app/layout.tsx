import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pure Crafted | Curated Excellence",
  description: "Discover thoughtfully selected wines, spirits and exceptional products. Retail and trade enquiries welcome.",
  applicationName: "Pure Crafted"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}