import React from "react";
import PanelTabs from "@/components/panel/PanelTabs";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-full bg-[#F5EDE6] flex flex-col font-ui text-[#1A1514] overflow-hidden">
      <div className="flex-shrink-0 z-20 bg-[#FCFBF9]">
        <PanelTabs />
      </div>
      <main className="flex-1 flex flex-col relative bg-[#F5EDE6] overflow-y-auto min-h-0">
        {children}
      </main>
    </div>
  );
}
