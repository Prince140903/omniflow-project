import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Omniflow Technologies - Industrial Pumps & Energy solutions",
  description:
    "Authorized distributor for Armstrong Pumps, LEO Pumps, and March Pumpen. Energy-saving, water-saving industrial pump systems and Energy solutions. Serving Mumbai and Maharashtra industries.",
  keywords:
    "Armstrong pumps, LEO pumps, March Pumpen, industrial pumps, energy solutions, chemical pumps, fire pumps, HVAC pumps, sewage pumps, water filtration, STP plants, Mumbai industrial solutions",
  icons: {
    icon: "/images/favicon.ico",
  },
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
