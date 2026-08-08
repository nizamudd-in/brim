import type { Metadata } from "next";
import { Anton, Fraunces, Poppins } from "next/font/google";
import "./globals.css";
import GSAPProvider from "@/components/common/GSAPProvider";
import CustomCursor from "@/components/common/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  weight: ["400", "500"],
  style: ["italic", "normal"],
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BRIM Burgers | Smashed Different.",
  description:
    "BRIM Burgers — flame-charred halal smash burgers, and a growing UK franchise. Own a BRIM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-scrollbar">
      <body className={`${anton.variable} ${fraunces.variable} ${poppins.variable}`}>
        <GSAPProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <CookieConsent />
        </GSAPProvider>
      </body>
    </html>
  );
}
