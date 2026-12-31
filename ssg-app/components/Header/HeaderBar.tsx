"use client"

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {AlignRight as Hamburger} from 'lucide-react';

import { Button } from "@/components/ui/Button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink, NavigationMenuList,
  NavigationMenuTrigger, navigationMenuTriggerStyle
} from "@/components/ui/NavigationMenu";
import {linkGroup} from "@/lib/link_types";


/**
 * These are the links for the header navigation. Links are organized into groups. These groups are rendered as
 * dropdowns (tab and desktop) or list in a sidebar (mobile).
 * */
const headerLinks : linkGroup[] = [
  {
    title: "Government",
    links: [
      { name: "Executive",        href: "/government/executive" },
      { name: "Legislative",      href: "/government/legislative" },
      { name: "Judiciary",        href: "/government/judiciary" },
      { name: "Constitution",     href: "/government/constitution" },
    ]
  },
  {
    title: "Actions",
    links: [
      { name: "Session",            href: "/actions/sessions" },
      { name: "Resolutions",        href: "/actions/resolutions" },
      { name: "Executive orders",   href: "/actions/eo" },
      { name: "Projects",           href: "/actions/projects" },
    ]
  },
  {
    title: "Officers",
    links: "/government/officers"
  },
  {
    title: "TLA",
    links: "/tla"
  },
  {
    title: "Concerns",
    links: "/concerns"
  },
];

function subscribeToMobileQuery(callback: () => void) {
  const mediaQuery = window.matchMedia("(max-width: 767px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function HeaderBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useSyncExternalStore(
    subscribeToMobileQuery,
    getMobileSnapshot,
    () => false
  );
  
  return (
    <header className="flex w-full items-center px-4 sm:px-6 md:px-8 lg:px-12 py-3 md:py-6 justify-between fixed top-0 z-50 bg-background/90 backdrop-blur-lg text-dark-neutral">
      <Link href="/" className="flex gap-2.5 sm:gap-3 items-center transition-transform duration-200 active:scale-[0.97]">
        <Image width={40} height={40} src="/logo.png" alt="Website logo" className="h-8 w-auto" style={{ width: "auto" }}/>
        <span className="font-bold lg:hidden font-serif text-sm sm:text-base select-none">
          CIT-U SSG
        </span>
        <span className="font-bold hidden lg:block font-serif text-md select-none">
          CIT-U Supreme Student Government
        </span>
      </Link>

      { /**
       This is the header navigation links.
       In mobile (<640px), it renders a hamburger with a toggle sidebar.
       In tab and desktop, it renders a row of link tabs.
       */
        isMobile ? (
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
              <Hamburger />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col py-12 gap-8 px-6 overflow-y-auto scrollbar-thin">
              {headerLinks.map((linkGroup) => (
                <React.Fragment key={linkGroup.title}>
                  {Array.isArray(linkGroup.links) ? (
                    <div className="flex flex-col gap-3">
                      <span className="text-lg font-serif font-bold text-maroon flex">{linkGroup.title}</span>
                      <div className="flex flex-col gap-1 text-balance">
                        {linkGroup.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex min-h-[44px] items-center py-2.5 text-base transition-colors duration-150 hover:text-maroon touch-manipulation"
                          >
                            {link.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={linkGroup.links}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[44px] items-center py-2.5 text-lg font-serif font-bold text-maroon transition-colors duration-150 hover:text-maroon-light touch-manipulation"
                    >
                      {linkGroup.title}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      ) : (
        <NavigationMenu viewport={false}>
          <NavigationMenuList>
            {headerLinks.map((linkGroup, index) =>
              (Array.isArray(linkGroup.links) ? (
                <NavigationMenuItem key={index}>
                  <NavigationMenuTrigger>{linkGroup.title}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="flex flex-col pl-0 py-2 w-[160px] gap-2">
                      {linkGroup.links.map((link, index) => (
                        <li key={index}>
                          <NavigationMenuLink asChild>
                            <Link href={link.href}>{link.name}</Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={index}>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href={linkGroup.links}>{linkGroup.title}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))
            )}
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </header>
  );
}

export default HeaderBar;