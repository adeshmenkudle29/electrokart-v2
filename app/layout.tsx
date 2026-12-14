import type { Metadata } from "next";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "ElectroKart.in | Robotics & Electronics Store",
  description: "India's fast-growing electronics hardware store for makers and industries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ShopProvider>
          {children}
          <CartDrawer />
        </ShopProvider>
      </body>
    </html>
  );
}