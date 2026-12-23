import React from 'react';
import { notFound } from 'next/navigation';
import { ResolutionModelPlus } from "@/backend/models/resolutionModel";
import { fetchResolutionById } from "@/backend/controllers/resolutionController";
import { UserIcon } from "lucide-react";
import BackButton from "@/components/ui/BackButton";

export const revalidate = 300;

function renderClauseBlock(key: React.Key, label: string, rawText: string, listIndent = "pl-4") {
  const [content, list] = rawText.split("\\list");
  return (
    <div key={key}>
      <p className="prose prose-lg prose-neutral leading-7">
        <strong>{label}</strong>, {content.trim()}
      </p>
      {list && list.trim().length > 0 && (
        <div className={`${listIndent} gap-2`}>
          {list.split("\\i").map((item, idx) => (
            <p key={idx} className="pb-1">
              {item.trim()}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let resolution: ResolutionModelPlus | null = null;

  try {
    resolution = await fetchResolutionById(id);
  } catch (error) {
    console.error("Error loading resolution data:", error);
  }

  if (!resolution) {
    notFound();
  }

  if (!resolution.number) {
    return <div>Resolution not yet publicly available</div>;
  }

  const text = resolution.body && resolution.body.length > 0 ? resolution.body : null;
  const sections = text ? text.split("---END OF SECTION---") : [];

  const whereasClauses = sections[0]
    ? sections[0]
        .split(/(?:\\n)?WHEREAS,\s*/i)
        .map((clause) => clause.trim())
        .filter(Boolean)
    : [];

  const nowThereforeClause = sections[1]
    ? sections[1].replace(/^(?:\\n)?NOW,\s*THEREFORE,\s*/i, "").trim()
    : "";

  const resolvedSection = sections[2] || "";
  const resolvedTokens = resolvedSection
    .split(/(?=(?:\\n)?(?:RESOLVED,\s*AS\s+IT\s+IS\s+HEREBY\s+RESOLVED,|BE\s+IT\s+FURTHER\s+RESOLVED,|BE\s+IT\s+FINALLY\s+RESOLVED,))/i)
    .map((t) => t.replace(/^\\n/, "").trim())
    .filter(Boolean);

  const adoptedOrFooter = sections[3] ? sections[3].replace(/^\\n/, "").trim() : "";

  const cleanTitle = resolution.title.split("by Hon. ")[0].trim();

  return (
    <div className="flex flex-col w-full max-w-[840px] h-fit gap-8 md:gap-10 mx-auto">
      <BackButton fallbackHref="/actions/resolutions" label="Back" />
      <div className="flex flex-col w-full gap-8 md:gap-12 pb-8 md:pb-12 border-b border-dark-neutral/20">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-dark-neutral/60">
            Resolution No. {resolution.number} • Series {resolution.series}
          </span>
          <h1 className="font-serif text-xl md:text-3xl lg:text-4xl leading-8 md:leading-10 lg:leading-14 italic">
            {resolution.is_adopted ? "A Resolution" : "A Proposed Resolution"} {cleanTitle}
          </h1>
        </div>

        <div className="flex flex-col gap-6">
          <div className="w-full flex flex-col md:flex-row gap-8 justify-between md:items-end">
            {resolution.author && (
              <div className="flex gap-3">
                <div className="w-14 h-14 rounded-full bg-gold_gradient">
                  {resolution.author.photo ? (
                    <div className="flex w-15 h-15 rounded-full bg-gold_gradient justify-center items-start overflow-hidden">
                      <img
                        src={`/api/images?filename=${encodeURIComponent(resolution.author.photo)}`}
                        alt={`Hon. ${resolution.author.firstname} ${resolution.author.lastname}`}
                        className="w-full object-cover mt-1/2"
                      />
                    </div>
                  ) : (
                    <div className="flex w-15 h-15 rounded-full bg-gold_gradient px-3 justify-center items-center overflow-hidden">
                      <UserIcon className="w-20 h-20 text-light-neutral/80" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-lg font-bold">
                    Hon. {resolution.author.firstname} {resolution.author.lastname}
                  </span>
                  <span className="italic font-medium text-dark-neutral/80">main author</span>
                </div>
              </div>
            )}
          </div>

          {resolution.co_authors && resolution.co_authors.length > 0 && (
            <div className="flex flex-col gap-2 text-sm text-dark-neutral/90 max-w-[720px]">
              <span className="font-medium italic">co-authored with</span>
              <div className="grid sm:grid-cols-2 gap-y-2 gap-x-4 md:pl-6">
                {resolution.co_authors.map((coAuthor, index) => (
                  <div className="flex gap-2 items-center font-medium" key={coAuthor.id || index}>
                    {coAuthor.photo ? (
                      <div className="flex w-7 h-7 rounded-full bg-gold_gradient justify-center items-start overflow-hidden border border-light-neutral">
                        <img
                          src={`/api/images?filename=${encodeURIComponent(coAuthor.photo)}`}
                          alt={`Hon. ${coAuthor.firstname} ${coAuthor.lastname}`}
                          className="w-full object-cover mt-1/2"
                        />
                      </div>
                    ) : (
                      <div className="flex w-7 h-7 rounded-full bg-gold_gradient pt-1 px-1 justify-center items-center overflow-hidden border border-light-neutral">
                        <UserIcon className="w-20 h-20 text-light-neutral/80" />
                      </div>
                    )}
                    <span>
                      Hon. {coAuthor.firstname} {coAuthor.lastname}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {resolution.body && resolution.body.length > 0 && (
        <article className="flex flex-col gap-4 w-full font-serif">
          {whereasClauses.map((section, index) =>
            renderClauseBlock(`whereas-${index}`, "WHEREAS", section, "pl-2")
          )}

          {nowThereforeClause && (
            <p className="prose prose-lg prose-neutral leading-7">
              <strong>NOW, THEREFORE</strong>, {nowThereforeClause}
            </p>
          )}

          {resolvedTokens.map((tok, index) => {
            if (/^RESOLVED,\s*AS\s+IT\s+IS\s+HEREBY\s+RESOLVED,/i.test(tok)) {
              return renderClauseBlock(
                `res-${index}`,
                "RESOLVED, AS IT IS HEREBY RESOLVED",
                tok.replace(/^RESOLVED,\s*AS\s+IT\s+IS\s+HEREBY\s+RESOLVED,\s*/i, "")
              );
            }
            if (/^BE\s+IT\s+FINALLY\s+RESOLVED,/i.test(tok)) {
              return renderClauseBlock(
                `res-${index}`,
                "BE IT FINALLY RESOLVED",
                tok.replace(/^BE\s+IT\s+FINALLY\s+RESOLVED,\s*/i, "")
              );
            }
            return renderClauseBlock(
              `res-${index}`,
              "BE IT FURTHER RESOLVED",
              tok.replace(/^BE\s+IT\s+FURTHER\s+RESOLVED,\s*/i, "")
            );
          })}

          {adoptedOrFooter && (
            <p className="prose prose-base prose-neutral italic text-dark-neutral/80 pt-4 border-t border-dark-neutral/10">
              {adoptedOrFooter}
            </p>
          )}
        </article>
      )}
    </div>
  );
}
