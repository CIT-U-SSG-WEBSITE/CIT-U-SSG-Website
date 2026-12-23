"use client";

import React from 'react';

type Props = {
  summary: string  | null | undefined;
}

function SessionSummary({ summary }: Props) {
  const paragraphs = (summary || "")
    .split(/\\n|\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="w-full flex flex-col gap-4 text-dark-neutral mt-2">
      {paragraphs.map((line, index) => (
        <p key={index}>
          {line}
        </p>
      ))}
    </div>
  );
}

export default SessionSummary;