import React from 'react';
import { ArrowUp } from 'lucide-react';
import {Constitution} from "@/backend/models/constitutionModel";
import {constitution2024} from "@/data_port/constitution";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

function Page() {
  const constitution : Constitution = constitution2024;

  return (
    <div id="constitution-top" className="scroll-mt-32 flex flex-col w-full h-fit gap-12">
      <div className="flex h-[240px] md:h-[360px] lg:h-[420px] rounded-3xl object-cover w-full justify-center items-start overflow-hidden bg-near-white">
        <img
          src="/banner-constitution.png"
          alt="constitution photo"
          loading="lazy"
          className="h-full w-full object-cover rounded-3xl"
        />
      </div>

      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-col w-full gap-1">
          <h1 className="font-serif text-3xl font-bold">{constitution.title}</h1>
        </div>

        {/* Per-article shortcut buttons */}
        <nav
          aria-label="Constitution articles"
          className="rounded-3xl bg-near-white p-5 md:p-6 shadow-sm border border-dark-neutral/5 flex flex-col gap-3"
        >
          <span className="text-xs font-medium uppercase tracking-wider text-dark-neutral/60">
            Quick Navigation
          </span>
          <div className="flex flex-wrap gap-2">
            <a
              href="#preamble"
              className="rounded-full border border-maroon/20 bg-background px-3.5 py-1.5 text-xs md:text-sm font-medium text-maroon transition-[background-color,color,transform] duration-150 hover:bg-maroon hover:text-near-white active:scale-[0.97]"
            >
              Preamble
            </a>
            {constitution.articles.map((article, index) => (
              <a
                key={`shortcut-${index}`}
                href={`#article-${index + 1}`}
                title={article.title}
                className="rounded-full border border-dark-neutral/15 bg-background px-3.5 py-1.5 text-xs md:text-sm font-medium text-dark-neutral transition-[background-color,color,border-color,transform] duration-150 hover:border-maroon hover:bg-maroon hover:text-near-white active:scale-[0.97]"
              >
                Article {index + 1}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <article id="preamble" className="scroll-mt-32 flex flex-col gap-3 w-full">
        <h2 className="font-serif text-2xl font-bold">Preamble</h2>
        <p>{constitution.preamble}</p>
      </article>

      {constitution.articles.map((article, index) => (
        <article
          className="scroll-mt-32 flex flex-col gap-4 w-full"
          key={`article-${index}`}
          id={`article-${index + 1}`}
        >
          <h2 className="font-serif text-2xl font-bold">{`Article ${index + 1}: ${article.title}`}</h2>
          {article.sections.map((section, secIndex) => (
            <div key={secIndex}>
              <p>
                <strong>Section {secIndex + 1}.</strong> {section.text}
              </p>
              {section.clauses && (
                <ol type="a" style={{ listStyleType: "lower-alpha" }} className="ml-8">
                  {section.clauses.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </article>
      ))}

      <div className="border-t border-dark-neutral/10 pt-8 flex justify-end">
        <a
          href="#constitution-top"
          className="group inline-flex w-fit items-center gap-2 rounded-full border border-maroon/20 bg-near-white px-5 py-2.5 text-sm font-medium text-maroon shadow-xs transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-maroon hover:bg-maroon hover:text-near-white active:scale-[0.97]"
        >
          <ArrowUp
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
          <span>Back to top</span>
        </a>
      </div>

      <ScrollToTopButton />
    </div>
  );
}

export default Page;
