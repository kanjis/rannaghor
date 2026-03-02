import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartSummary } from "@/components/CartSummary";
import { RestaurantJsonLd } from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rannaghor | Restaurant",
  description: "Authentic flavors, made with love. Order online or visit us.",
  openGraph: {
    title: "Rannaghor Restaurant",
    description: "Authentic flavors, made with love.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <RestaurantJsonLd />
        <CartProvider>
          {children}
          <CartSummary />
        </CartProvider>
      </body>
    </html>
  );
}
