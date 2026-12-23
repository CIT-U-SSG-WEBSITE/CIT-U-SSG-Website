import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | CIT-U Supreme Student Government",
  description:
    "Official Privacy Policy of the Cebu Institute of Technology - University Supreme Student Government (CIT-U SSG) portal.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full max-w-[960px] mx-auto px-4 md:px-10 py-10 md:py-16 flex flex-col gap-8">
      <header className="bg-maroon_gradient text-light-neutral rounded-3xl p-8 md:p-12 shadow-md flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
          Official Governance Portal
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
          Privacy Policy
        </h1>
        <p className="text-sm md:text-base text-light-neutral/85 max-w-[680px]">
          Cebu Institute of Technology - University Supreme Student Government (CIT-U SSG)
        </p>
      </header>

      <article className="bg-near-white text-dark-neutral rounded-3xl shadow-sm p-6 md:p-12 flex flex-col gap-8 leading-relaxed text-sm md:text-base">
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            1. Overview &amp; Commitment
          </h2>
          <p>
            The Cebu Institute of Technology - University Supreme Student Government
            (&ldquo;CIT-U SSG&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects the privacy of
            all Technologians, student leaders, and visitors using this official portal. We
            handle student and governance information in accordance with the Philippine Data
            Privacy Act of 2012 (Republic Act No. 10173), its Implementing Rules and Regulations,
            and applicable University policies.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            2. Information We Collect and Publish
          </h2>
          <p>Depending on how you interact with the portal, we may process:</p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>
              <strong>Public Governance Records:</strong> Official SSG resolutions, executive
              orders, session agendas, attendance summaries, and constitutional documents published
              for student transparency.
            </li>
            <li>
              <strong>Student Officer Directory:</strong> Names, official positions, colleges,
              committees, commissions, and departments of elected and appointed SSG officers
              serving the current and archived administrations.
            </li>
            <li>
              <strong>Inquiries &amp; Submissions:</strong> Institutional email address, student
              ID number, course, year level, and message content voluntarily submitted through our
              contact form or sent to{" "}
              <a
                href="mailto:ssg@cit.edu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon underline underline-offset-4 hover:text-maroon-light"
              >
                ssg@cit.edu
              </a>
              .
            </li>
            <li>
              <strong>Administrative Authentication Data:</strong> Essential session cookies used
              strictly to authenticate authorized SSG administrators accessing the{" "}
              <code>/admin</code> dashboard.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            3. How We Use Information
          </h2>
          <p>Information processed through this portal is used exclusively to:</p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>Provide transparent access to SSG legislative, executive, and judicial records.</li>
            <li>Respond to student inquiries, concerns, and official correspondence.</li>
            <li>Maintain accurate officer directories and institutional accountability.</li>
            <li>Protect the security, integrity, and availability of the portal.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            4. Cookies and Essential Storage
          </h2>
          <p>
            This website does not use third-party advertising trackers or sell browsing profiles.
            Essential cookies are used solely for administrative authentication on{" "}
            <code>/admin</code> routes, while standard browser storage may be used to preserve UI
            experience state.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            5. Data Sharing and Third-Party Platforms
          </h2>
          <p>
            We do not sell, rent, or trade student information. Public governance records are
            hosted securely on our cloud database and hosting infrastructure. Links to external
            social media platforms (such as Facebook, Instagram, X, and Outlook) open in a new
            browser tab and are governed by the respective privacy policies of those platforms.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            6. Data Security, Retention, and Your Rights
          </h2>
          <p>
            We apply role-based access controls, row-level database policies, and encrypted
            connections to protect portal records. Under Republic Act No. 10173, you have the right
            to be informed, to access, and to request correction or removal of inaccurate personal
            data where legally and institutionally applicable.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-maroon">
            7. Contact the CIT-U SSG
          </h2>
          <p>
            For privacy concerns, record corrections, or data inquiries, please reach out to us:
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
            href="/terms-and-conditions"
            className="text-maroon font-medium underline-offset-4 hover:underline"
          >
            Read Terms and Conditions &rarr;
          </Link>
          <Link
            href="/"
            className="text-dark-neutral/75 hover:text-maroon transition-colors duration-150"
          >
            &larr; Back to Home
          </Link>
        </div>
      </article>
    </div>
  );
}
