import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Terms and Conditions | CIT-U Supreme Student Government",
  description:
    "Official Terms and Conditions governing the use of the CIT-U Supreme Student Government website.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="w-full max-w-[960px] mx-auto px-4 md:px-10 py-10 md:py-16 flex flex-col gap-8">
      <header className="bg-maroon_gradient text-light-neutral rounded-3xl p-8 md:p-12 shadow-md flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
          Official Governance Portal
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
          Terms and Conditions
        </h1>
        <p className="text-sm md:text-base text-light-neutral/85 max-w-[680px]">
          Cebu Institute of Technology - University Supreme Student Government (CIT-U SSG)
        </p>
      </header>

      <article className="bg-near-white text-dark-neutral rounded-3xl shadow-sm p-6 md:p-12 flex flex-col gap-8 leading-relaxed text-sm md:text-base">
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using the official website of the Cebu Institute of Technology -
            University Supreme Student Government (&ldquo;CIT-U SSG&rdquo;), you agree to comply
            with these Terms and Conditions, our{" "}
            <Link
              href="/privacy-policy"
              className="text-maroon underline underline-offset-4 hover:text-maroon-light"
            >
              Privacy Policy
            </Link>
            , and applicable University regulations.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            2. Official Informational Purpose &amp; Archival Precedence
          </h2>
          <p>
            This portal serves as the public transparency and information platform of the 42nd
            CIT-U Supreme Student Government. While we strive to keep all resolutions, executive
            orders, session minutes, and officer rosters accurate and up to date, signed official
            archival copies maintained by the SSG Secretariat and the University prevail in the
            event of any discrepancy.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            3. Acceptable Use
          </h2>
          <p>When using this portal, you agree not to:</p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>
              Attempt unauthorized access to restricted administrative routes (<code>/admin</code>),
              databases, or hosting infrastructure.
            </li>
            <li>
              Disrupt service availability, conduct automated scraping that degrades performance,
              or introduce malicious code.
            </li>
            <li>
              Impersonate any CIT-U SSG officer, representative, or University official, or submit
              false, defamatory, or abusive messages through contact channels.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            4. Intellectual Property &amp; Official Branding
          </h2>
          <p>
            The CIT-U SSG name, official seals, logos, graphics, and published governance materials
            belong to the Cebu Institute of Technology - University Supreme Student Government and
            the University. Public governance documents may be cited or referenced for student,
            academic, and civic purposes with proper attribution, provided they are not altered or
            misrepresented.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            5. External Links and Social Media Channels
          </h2>
          <p>
            This portal contains links to official CIT-U SSG social media pages and external
            services, which open in a new browser tab for your convenience. CIT-U SSG is not
            responsible for the availability, content, or policies of external third-party
            platforms.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            6. Disclaimer &amp; Service Availability
          </h2>
          <p>
            This website is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis. CIT-U SSG may update, temporarily suspend, or modify portal features and
            published content at any time without prior notice.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            7. Revisions and Contact Information
          </h2>
          <p>
            CIT-U SSG reserves the right to update these Terms and Conditions as governance
            processes evolve. Questions regarding these terms may be directed to:
          </p>
          <div className="rounded-2xl bg-light-neutral/70 p-4 md:p-5 text-sm flex flex-col gap-1">
            <span className="font-serif font-bold text-dark-neutral">
              CIT-U Supreme Student Government Office
            </span>
            <span>
              RTL204, Cebu Institute of Technology - University, N. Bacalso Avenue, Cebu City,
              Philippines
            </span>
            <span>
              Email:{" "}
              <a
                href="mailto:ssg@cit.edu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon underline underline-offset-4 hover:text-maroon-light"
              >
                ssg@cit.edu
              </a>
            </span>
          </div>
        </section>

        <div className="border-t border-border pt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link
            href="/privacy-policy"
            className="text-maroon font-medium underline-offset-4 hover:underline"
          >
            &larr; Read Privacy Policy
          </Link>
          <Link
            href="/"
            className="text-dark-neutral/75 hover:text-maroon transition-colors duration-150"
          >
            Back to Home
          </Link>
        </div>
      </article>
    </div>
  );
}
