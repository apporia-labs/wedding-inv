"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { COPY } from "@/lib/copy";
import { HelpCircle, Monitor, ExternalLink, Plus } from "lucide-react";
import HelpModal from "./HelpModal";
import { cn } from "@/lib/utils";

export default function PanelTopBar() {
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <>
      <div className="bg-[#fcfaf8] px-8 h-14 flex items-center justify-end gap-8 border-b border-stone-200/60">
        <button
          onClick={() => setIsHelpOpen(true)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <HelpCircle className="w-4 h-4 stroke-[2]" />
          <span className="text-[10px] font-bold tracking-widest uppercase">{COPY.panel.topBar.help}</span>
        </button>

        <button className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors md:hidden">
          <Monitor className="w-4 h-4 stroke-[2]" />
          <span className="text-[10px] font-bold tracking-widest uppercase">{COPY.panel.topBar.preview}</span>
        </button>

        <Link
          href="/s/demo"
          target="_blank"
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <ExternalLink className="w-4 h-4 stroke-[2]" />
          <span className="text-[10px] font-bold tracking-widest uppercase">{COPY.panel.topBar.openLink}</span>
        </Link>

        <button className="flex items-center gap-2 text-[#6b5246] hover:text-stone-900 transition-colors">
          <Plus className="w-4 h-4 stroke-[2]" />
          <span className="text-[10px] font-bold tracking-widest uppercase">{COPY.panel.topBar.newInvitation}</span>
        </button>
      </div>

      {isHelpOpen && <HelpModal onClose={() => setIsHelpOpen(false)} />}
    </>
  );
}
