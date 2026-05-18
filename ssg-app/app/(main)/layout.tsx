import * as React from "react";
import HeaderBar from "@/components/Header/HeaderBar";
import FooterBar from "@/components/Footer/FooterBar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <HeaderBar />
      <main className="mt-[84px] md:mt-[120px] min-h-screen">
        {children}
      </main>
      <FooterBar />
    </>
  );
}
