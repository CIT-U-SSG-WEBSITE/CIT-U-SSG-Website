import React from 'react';
import { UserRound as UserIcon } from "lucide-react";

function PresidentialMessage() {
  return (
    <>
      {/* Mobile / tablet layout */}
      <section className="flex lg:hidden flex-col gap-8 px-8 md:px-12 py-8 w-full bg-maroon_gradient text-light-neutral justify-center items-center">
        <div className="flex gap-4 w-fit justify-center items-center">
          <div className="flex h-[64px] w-[64px] shrink-0 justify-center items-center rounded-full bg-gold_gradient">
            <UserIcon className="w-8 h-8 text-light-neutral/85" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold">Chelcy Kate Kwong</span>
            <span>SSG President, &apos;2526</span>
          </div>
        </div>
        <p className="italic text-center">
          &ldquo;The SSG exists to serve, to listen, and to lead with integrity. This term, we move forward together — guided by purpose, and grounded in the voice of every Technologian.&rdquo;
        </p>
      </section>

      {/* Desktop layout */}
      <section className="hidden lg:flex gap-12 px-20 w-full h-[268px] bg-maroon_gradient text-light-neutral justify-center items-center">
        <div className="flex w-[220px] h-[220px] shrink-0 justify-center items-center rounded-3xl bg-gold_gradient">
          <UserIcon className="w-28 h-28 text-light-neutral/85" strokeWidth={1.25} />
        </div>
        <div className="MESSAGE_CONTENT flex flex-col gap-8 w-full max-w-[780px] justify-center">
          <p>
            &ldquo;The SSG exists to serve, to listen, and to lead with integrity. This term, we move forward together — guided by purpose, and grounded in the voice of every Technologian.&rdquo;
          </p>
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold">Chelcy Kate Kwong</span>
            <span>SSG President, &apos;2526</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default PresidentialMessage;
