"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COPY } from "@/lib/copy";
import { Mail, Users, Palette, Link as LinkIcon, HelpCircle, ExternalLink, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import HelpModal from "./HelpModal";

const TABS = [
  { name: COPY.panel.tabs.invitation, href: "/panel", icon: Mail },
  { name: COPY.panel.tabs.guests, href: "/panel/misafirler", icon: Users },
  { name: COPY.panel.tabs.settings, href: "/panel/ayarlar", icon: Palette },
  { name: COPY.panel.tabs.links, href: "/panel/linkler", icon: LinkIcon },
];

export default function PanelTabs() {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <>
      <div className="bg-[#FCFBF9] border-b border-[#EFEBE5] relative h-[72px] flex items-center justify-between px-4 sm:px-8 shadow-sm">
        
        {/* Left: Progress Status (Ultra Minimal) */}
        <div className="hidden lg:flex items-center gap-3 w-[240px]">
          <span className="text-[10px] font-body uppercase tracking-[0.2em] text-[#8C8276] font-bold">Durum</span>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-[#1A1514] animate-pulse shadow-[0_0_8px_rgba(26,21,20,0.3)]" />
             <span className="text-[11px] font-body text-[#1A1514] font-bold">%45 Tamamlandı</span>
          </div>
        </div>

        {/* Center: Tabs */}
        <nav className="flex items-center justify-center gap-1 sm:gap-4 h-full">
          {TABS.map((tab) => {
            const isActive = pathname === tab.href;
            const Icon = tab.icon;
            
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center justify-center min-w-[76px] h-full transition-colors relative outline-none focus:outline-none focus:ring-0",
                  isActive
                    ? "text-[#1A1514]"
                    : "text-[#8C8276] hover:text-[#1A1514]"
                )}
              >
                <Icon className={cn("w-5 h-5 mb-1 transition-all", isActive ? "stroke-[2]" : "stroke-[1.5]")} />
                <span className={cn("text-[10px] tracking-widest uppercase", isActive ? "font-bold" : "font-semibold")}>
                  {tab.name}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#1A1514] rounded-none" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center justify-end gap-6 w-[240px]">
          <button 
            onClick={() => setIsHelpOpen(true)}
            className="flex items-center gap-2 text-[#8C8276] hover:text-[#1A1514] transition-colors outline-none focus:outline-none"
          >
            <HelpCircle className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[10px] font-bold tracking-widest uppercase whitespace-nowrap">{COPY.panel.topBar.help}</span>
          </button>
          
          <Link 
            href="/s/demo" 
            target="_blank" 
            className="flex items-center gap-2 text-[#8C8276] hover:text-[#1A1514] transition-colors outline-none focus:outline-none"
          >
             <ExternalLink className="w-4 h-4 stroke-[1.5]" />
             <span className="text-[10px] font-bold tracking-widest uppercase whitespace-nowrap">{COPY.panel.topBar.openLink}</span>
          </Link>

          <button className="flex items-center gap-2 text-[#1A1514] hover:text-[#8C8276] transition-colors outline-none focus:outline-none">
             <Plus className="w-4 h-4 stroke-[2]" />
             <span className="text-[10px] font-bold tracking-widest uppercase whitespace-nowrap">{COPY.panel.topBar.newInvitation}</span>
          </button>
        </div>

        {/* Zero-Height Progress Bar exactly on the bottom border */}
        <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-transparent">
          <div className="h-full bg-[#1A1514] w-[45%] transition-all duration-1000 ease-out" />
        </div>
      </div>

      {isHelpOpen && <HelpModal onClose={() => setIsHelpOpen(false)} />}
    </>
  );
}
