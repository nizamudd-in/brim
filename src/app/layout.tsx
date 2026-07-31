import type { Metadata } from "next";
import { Anton, Caveat, Poppins } from "next/font/google";
import "./globals.css";
import GSAPProvider from "@/components/common/GSAPProvider";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barakah Smash | Premium Halal Smash Burgers",
  description:
    "A premium halal restaurant experience — flame-charred smash burgers, storytelling scroll, and a journey across the flavors of the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-scrollbar">
      <body className={`${anton.variable} ${caveat.variable} ${poppins.variable}`}>
        <GSAPProvider>
          {children}
        </GSAPProvider>
      </body>
    </html>
  );
}
