"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { useSearchParams } from 'next/navigation';

type Props = {
  tabs: string[];
};

function SessionTabMenu({ tabs }: Props) {
  const searchParams = useSearchParams();
  const [selectedTab, setSelectedTab] = useState<string | null>(null);

  const tabParam = searchParams.get("tab");
  const currentTab =
    selectedTab && tabs.includes(selectedTab)
      ? selectedTab
      : tabParam && tabs.includes(tabParam)
        ? tabParam
        : tabs[0];

  const handleTabClick = (clickedTab: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", clickedTab);
    window.history.replaceState(null, '', `?${params.toString()}`);
    setSelectedTab(clickedTab);
  };

  return (
    <nav className="w-full overflow-x-auto scrollbar-thin pb-1">
      <ul className="flex gap-5 sm:gap-8">
        {tabs.map((tab) => (
          <li key={tab} className={`font-serif pb-1.5 flex w-fit transition-all duration-300 border-b-4 ${currentTab === tab ? "font-bold border-gold" : "border-transparent"}`}>
            <Button
              variant="ghost"
              className="whitespace-nowrap p-0 lg:font-medium"
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default SessionTabMenu;
