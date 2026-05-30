"use client";

import React, { useState } from "react";
import { COPY } from "@/lib/copy";
import { Search, Download, Trash2, Plus, ChevronDown, ChevronUp, CheckCircle2, XCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import AddGuestModal from "./AddGuestModal";

type GuestStatus = "attending" | "pending" | "declined";

interface Guest {
  id: string;
  name: string;
  status: GuestStatus;
  count: number;
  phone?: string;
  email?: string;
  note?: string;
  allergy?: string;
  date: string;
}

const MOCK_GUESTS: Guest[] = [
  { id: "1", name: "Ece Yılmaz", status: "attending", count: 2, phone: "0532 123 4567", email: "ece@example.com", note: "Harika bir düğün olacak!", date: "12 May 2026" },
  { id: "2", name: "Ahmet Kaya", status: "attending", count: 1, phone: "0533 987 6543", allergy: "Glutensiz menü tercih ediyorum.", date: "13 May 2026" },
  { id: "3", name: "Zeynep Demir", status: "pending", count: 2, date: "Eklendi: 14 May 2026" },
  { id: "4", name: "Burak Şahin", status: "declined", count: 1, note: "Maalesef o gün yurt dışında olacağım.", date: "15 May 2026" },
];

export default function GuestList() {
  const [filter, setFilter] = useState<"all" | GuestStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filters = [
    { id: "all", label: COPY.panel.guests.filters.all },
    { id: "attending", label: COPY.panel.guests.filters.attending },
    { id: "pending", label: COPY.panel.guests.filters.pending },
    { id: "declined", label: COPY.panel.guests.filters.declined },
  ];

  const filteredGuests = MOCK_GUESTS.filter(g => 
    (filter === "all" || g.status === filter) &&
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusIcon = (status: GuestStatus) => {
    switch(status) {
      case "attending": return <CheckCircle2 className="w-5 h-5 text-[#1E8E3E]" />;
      case "declined": return <XCircle className="w-5 h-5 text-[#D93025]" />;
      case "pending": return <Clock className="w-5 h-5 text-[#F29900]" />;
    }
  };

  return (
    <>
      <div className="bg-white border border-mk-border rounded-card shadow-sm overflow-hidden flex flex-col h-[600px]">
        {/* Toolbar */}
        <div className="p-4 border-b border-mk-border flex flex-col sm:flex-row justify-between gap-4 bg-mk-bg-surface">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-mk-text">{COPY.panel.guests.listTitle}</h3>
            <span className="text-xs font-medium bg-mk-border px-2 py-1 rounded-full text-mk-text-secondary">{MOCK_GUESTS.length} kişi</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 text-mk-text-secondary hover:text-mk-text hover:bg-mk-border rounded-md transition-colors" title={COPY.panel.guests.exportButton}>
              <Download className="w-4 h-4" />
            </button>
            <button className="p-2 text-mk-text-secondary hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title={COPY.panel.guests.deleteButton}>
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-mk-border mx-1"></div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-mk-text text-white text-sm font-medium rounded-md hover:bg-mk-text/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              {COPY.panel.guests.addButton}
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="p-4 border-b border-mk-border space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mk-text-muted" />
            <input 
              type="text" 
              placeholder={COPY.panel.guests.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text transition-colors"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as any)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                  filter === f.id
                    ? "bg-mk-text text-white"
                    : "bg-mk-bg-surface text-mk-text-secondary border border-mk-border hover:bg-mk-border"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto bg-mk-bg-surface">
          {filteredGuests.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-mk-text-muted p-8 text-center space-y-2">
              <Users className="w-12 h-12 opacity-20" />
              <p>Gösterilecek misafir bulunamadı.</p>
            </div>
          ) : (
            <div className="divide-y divide-mk-border">
              {filteredGuests.map(guest => (
                <div key={guest.id} className="bg-white group transition-colors hover:bg-mk-bg-subtle">
                  {/* Main Row */}
                  <div className="flex items-center px-4 py-3 gap-3">
                    <div className="flex-shrink-0">
                      {getStatusIcon(guest.status)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-mk-text truncate">{guest.name}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select 
                        defaultValue={guest.status}
                        className="text-xs bg-transparent border-none text-mk-text-secondary focus:ring-0 cursor-pointer hidden sm:block outline-none"
                        onClick={e => e.stopPropagation()}
                      >
                        <option value="attending">Katılacak</option>
                        <option value="pending">Beklemede</option>
                        <option value="declined">Reddetti</option>
                      </select>
                      
                      <button 
                        onClick={() => setExpandedId(expandedId === guest.id ? null : guest.id)}
                        className="p-1.5 bg-mk-bg-surface rounded-full text-mk-text-secondary hover:text-mk-text hover:bg-mk-border transition-colors"
                      >
                        {expandedId === guest.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedId === guest.id && (
                    <div className="px-4 pb-4 pt-1 ml-11">
                      <div className="bg-mk-bg-surface border border-mk-border rounded-md p-4 text-sm grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                        <div>
                          <span className="text-xs text-mk-text-muted block mb-0.5">Kişi Sayısı</span>
                          <span className="font-medium">{guest.count} Kişi</span>
                        </div>
                        <div>
                          <span className="text-xs text-mk-text-muted block mb-0.5">Yanıt Tarihi</span>
                          <span className="font-medium">{guest.date}</span>
                        </div>
                        {guest.phone && (
                          <div>
                            <span className="text-xs text-mk-text-muted block mb-0.5">Telefon</span>
                            <span className="font-medium">{guest.phone}</span>
                          </div>
                        )}
                        {guest.email && (
                          <div>
                            <span className="text-xs text-mk-text-muted block mb-0.5">E-posta</span>
                            <span className="font-medium">{guest.email}</span>
                          </div>
                        )}
                        {guest.note && (
                          <div className="sm:col-span-2">
                            <span className="text-xs text-mk-text-muted block mb-0.5">Not / Mesaj</span>
                            <p className="italic text-mk-text-secondary">"{guest.note}"</p>
                          </div>
                        )}
                        {guest.allergy && (
                          <div className="sm:col-span-2">
                            <span className="text-xs text-mk-text-muted block mb-0.5">Alerji / Beslenme</span>
                            <p className="text-[#D93025] font-medium">{guest.allergy}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {isAddModalOpen && <AddGuestModal onClose={() => setIsAddModalOpen(false)} />}
    </>
  );
}

// Temporary internal component, usually separate
function Users(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  );
}
