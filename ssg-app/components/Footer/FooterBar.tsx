import React from 'react';
import Image from "next/image";
import Link from "next/link";
import FooterNav from "@/components/Footer/FooterNav";


function FooterBar() {
  return (
    <footer className="w-full bg-maroon text-light-neutral px-5 py-10 sm:p-16 lg:p-20 flex flex-col gap-12 sm:gap-20">
      <div className="w-full flex flex-col lg:flex-row gap-12 sm:gap-20 lg:gap-0">
        <div className="w-full flex flex-col sm:flex-row lg:flex-col gap-10">
          <div className="w-full flex flex-col gap-6">
            <Image width={40} height={40} src="/logo.png" alt="Website logo" className="h-8 w-auto self-start object-contain" style={{ width: "auto" }} />
            <div className="flex flex-col gap-0.5">
              <span className="font-serif">42nd Supreme Student Government</span>
              <span className="text-sm">Cebu Institute of Technology - University</span>
            </div>
            <span className="text-sm">The sole representative and voice of the Technologians</span>
          </div>
          <div className="flex gap-5 items-center">
            <a
              href="https://www.facebook.com/cituniversity.ssg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CIT-U Supreme Student Government on Facebook"
              className="ssg-icon-hover inline-flex items-center justify-center p-1.5 -m-1.5"
            >
              <Image width={20} height={20} src="/facebook_logo.svg" alt="Facebook logo"/>
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CIT-U Supreme Student Government on Instagram"
              className="ssg-icon-hover inline-flex items-center justify-center p-1.5 -m-1.5"
            >
              <Image width={20} height={20} src="/instagram_logo.svg" alt="Instagram logo"/>
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CIT-U Supreme Student Government on X"
              className="ssg-icon-hover inline-flex items-center justify-center p-1.5 -m-1.5"
            >
              <Image width={19} height={20} src="/x_logo.svg" alt="X logo" style={{ height: "auto" }}/>
            </a>
            <a
              href="mailto:ssg@cit.edu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email CIT-U Supreme Student Government via Outlook"
              className="ssg-icon-hover inline-flex items-center justify-center p-1.5 -m-1.5"
            >
              <Image width={20} height={20} src="/outlook_logo.svg" alt="Outlook logo"/>
            </a>
          </div>
        </div>

        <FooterNav />
      </div>

      <div
        className="border-t border-light-neutral pt-4 w-full flex max-sm:flex-col max-sm:gap-4 justify-between text-sm">
        <span>© 2026 CIT-U Supreme Student Government. All rights reserved.</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-8">
          <Link
            href="/privacy-policy"
            className="transition-colors duration-150 hover:text-gold-light underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="transition-colors duration-150 hover:text-gold-light underline-offset-4 hover:underline"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default FooterBar;