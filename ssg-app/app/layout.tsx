import type { Metadata } from "next";
import { Merriweather, Open_Sans } from "next/font/google";
import "./globals.css";
import * as React from "react";

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ["300", "400", "700", "900"],
  style: ['normal', 'italic'],
  variable: '--font-merriweather',
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CIT-U Supreme Student Government",
  description: "The official website of the CIT-U Supreme Student Government",
};

export default function RootLayout({
  children,
} : Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${merriweather.variable} ${openSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
