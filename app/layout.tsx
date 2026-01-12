import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Omniflow Technologies - Industrial Pumps & Water Treatment Solutions",
  description:
    "Authorized distributor for Armstrong Pumps, LEO Pumps, and March Pumpen. Energy-saving, water-saving industrial pump systems and water treatment solutions. Serving Mumbai and Maharashtra industries.",
  keywords:
    "Armstrong pumps, LEO pumps, March Pumpen, industrial pumps, water treatment, chemical pumps, fire pumps, HVAC pumps, sewage pumps, water filtration, STP plants, Mumbai industrial solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
