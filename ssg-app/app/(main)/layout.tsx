import * as React from "react";
import HeaderBar from "@/components/Header/HeaderBar";
import FooterBar from "@/components/Footer/FooterBar";
import InitialSplash from "@/components/ui/InitialSplash";
import PageTransition from "@/components/ui/PageTransition";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <InitialSplash />
      <HeaderBar />
      <main className="mt-[68px] md:mt-[120px] min-h-screen overflow-x-clip">
        <PageTransition>{children}</PageTransition>
      </main>
      <FooterBar />
      <ScrollToTopButton />
    </>
  );
}
