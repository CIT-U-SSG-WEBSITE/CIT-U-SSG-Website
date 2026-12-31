"use client"

import React from 'react';
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/Accordion";
import Link from "next/link";
import {linkGroup} from "@/lib/link_types";

const footerLinks : linkGroup[] = [
  {
    title: "Government",
    links: [
      { name: "List of officers", href: "/government/officers" },
      { name: "Executive",        href: "/government/executive" },
      { name: "Legislative",      href: "/government/legislative" },
      { name: "Judiciary",        href: "/government/judiciary" },
    ]
  },
  {
    title: "Actions",
    links: [
      { name: "Session",            href: "/actions/sessions" },
      { name: "Resolutions",        href: "/actions/resolutions" },
      { name: "Executive orders",   href: "/actions/eo" },
      { name: "Projects",           href: "/actions/projects" },
      { name: "Technologian Leaders Academy", href: "/tla" },
      { name: "Technologian Concerns", href: "/concerns" },
    ]
  },
];

function FooterNav() {
  return (
    <>
      <div className="block sm:hidden w-full">
        <Accordion type="single" collapsible className="w-full">
          {footerLinks.map(linkGroup => (
            <AccordionItem value={linkGroup.title} key={linkGroup.title}>
              <AccordionTrigger className="font-serif text-lg">
                {linkGroup.title}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                {Array.isArray(linkGroup.links) && linkGroup.links.map(link => (
                  <Link key={link.name} href={link.href} className="text-sm">
                    {link.name}
                  </Link>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div className="hidden sm:flex w-full justify-between pt-3 sm:max-w-[440px] lg:max-w-[360px] xl:max-w-[480px]">
        {footerLinks.map(linkGroup => (
          <nav className="flex flex-col gap-4" key={linkGroup.title}>
            <span className="font-serif text-lg">
              {linkGroup.title}
            </span>
            {Array.isArray(linkGroup.links) && linkGroup.links.map(link => (
              <Link key={link.name} href={link.href} className="text-sm transition-colors duration-150 hover:text-gold-light">
                {link.name}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </>
  );
}

export default FooterNav;
