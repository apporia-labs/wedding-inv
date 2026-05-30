"use client";

import React, { useState } from "react";
import { COPY } from "@/lib/copy";
import { Share, Copy, CheckCircle2, XCircle } from "lucide-react";

export default function GuestStats() {
  const [copied, setCopied] = useState(false);
  const linkUrl = "https://davetiye.bizevleniyoruz.net/s/irem-kaan";

  const handleCopy = () => {
    navigator.clipboard.writeText(linkUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header & Link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-mk-text flex items-center gap-2">
          Misafirler
        </h2>
        <div className="flex items-center gap-2 bg-white border border-mk-border rounded-input px-3 py-1.5 shadow-sm">
          <span className="text-sm text-mk-text-secondary truncate max-w-[200px] sm:max-w-[300px]">
            {linkUrl}
          </span>
          <div className="flex items-center gap-1 border-l border-mk-border pl-2 ml-1">
            <button className="p-1.5 text-mk-text-secondary hover:text-mk-text transition-colors rounded-md hover:bg-mk-bg-subtle" title="Paylaş">
              <Share className="w-4 h-4" />
            </button>
            <button 
              onClick={handleCopy}
              className="p-1.5 text-mk-text-secondary hover:text-mk-text transition-colors rounded-md hover:bg-mk-bg-subtle" 
              title="Kopyala"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#E6F4EA] border border-[#CEEAD6] p-6 rounded-card relative overflow-hidden group">
          <div className="relative z-10 flex flex-col items-start gap-2">
            <div className="w-10 h-10 bg-[#1E8E3E] rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-4xl font-bold text-[#1E8E3E]">14</span>
            <span className="text-xs font-bold tracking-widest text-[#1E8E3E] uppercase mt-1">
              {COPY.panel.guests.attending}
            </span>
          </div>
          <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 text-[#1E8E3E] flex items-center justify-center font-bold text-sm hover:bg-white transition-colors">
            i
          </button>
        </div>

        <div className="bg-[#FCE8E6] border border-[#FAD2CF] p-6 rounded-card relative overflow-hidden group">
          <div className="relative z-10 flex flex-col items-start gap-2">
            <div className="w-10 h-10 bg-[#D93025] rounded-full flex items-center justify-center mb-2">
              <XCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-4xl font-bold text-[#D93025]">2</span>
            <span className="text-xs font-bold tracking-widest text-[#D93025] uppercase mt-1">
              {COPY.panel.guests.declined}
            </span>
          </div>
          <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 text-[#D93025] flex items-center justify-center font-bold text-sm hover:bg-white transition-colors">
            i
          </button>
        </div>
      </div>
    </div>
  );
}
