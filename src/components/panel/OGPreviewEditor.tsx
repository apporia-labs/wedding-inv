"use client";

import React, { useState } from "react";
import { Copy, Upload } from "lucide-react";

export default function OGPreviewEditor() {
  const [title, setTitle] = useState("İrem & Kaan Düğün Davetiyesi 27.06.2026");
  const [description, setDescription] = useState("Düğünümüze davetlisiniz! Bu mutlu günümüzde sizleri aramızda görmekten mutluluk duyarız.");
  
  const linkUrl = "https://davetiye.bizevleniyoruz.net/s/irem-kaan";
  const lockedSlug = "irem-kaan";

  const handleCopy = () => {
    navigator.clipboard.writeText(linkUrl);
    // show feedback toast in real app
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Right Column (on desktop): WhatsApp Preview */}
      <div className="order-first lg:order-last space-y-4">
        <h3 className="text-sm font-semibold tracking-wider text-mk-text uppercase">WhatsApp Önizlemesi</h3>
        
        {/* WhatsApp Chat Bubble Mock */}
        <div className="bg-[#EFEAE2] p-4 rounded-xl max-w-sm w-full mx-auto lg:mx-0">
          <div className="bg-[#E2F7CB] rounded-lg rounded-tr-none shadow-sm overflow-hidden w-[300px] ml-auto">
            {/* Mock Image */}
            <div className="w-full h-[150px] bg-mk-border relative flex items-center justify-center overflow-hidden bg-[url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600')] bg-cover bg-center">
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            
            <div className="p-2.5 space-y-1">
              <h4 className="text-[15px] font-semibold text-mk-text leading-tight line-clamp-1">{title}</h4>
              <p className="text-[13px] text-mk-text-secondary leading-snug line-clamp-2">{description}</p>
              <p className="text-[11px] text-[#027EB5] mt-1 truncate">davetiye.bizevleniyoruz.net</p>
            </div>
          </div>
          <div className="text-[10px] text-mk-text-muted text-right mt-1 pr-1">12:34</div>
        </div>
      </div>

      {/* Left Column: Form */}
      <div className="space-y-6">
        <div className="space-y-4 border border-mk-border rounded-card p-6 bg-white">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary uppercase">Link Adresi (Değiştirilemez)</label>
            <input 
              type="text" 
              value={lockedSlug} 
              disabled 
              className="w-full px-3 py-2 border border-mk-border rounded-input text-sm bg-mk-bg-subtle text-mk-text-muted cursor-not-allowed" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary uppercase">Başlık</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary uppercase">Açıklama</label>
            <textarea 
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow resize-none" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary uppercase">Görsel (1200x630 önerilir)</label>
            <button className="flex items-center gap-2 px-4 py-2 bg-mk-bg-surface border border-mk-border text-mk-text text-sm font-medium rounded-full hover:bg-mk-border transition-colors">
              <Upload className="w-4 h-4" />
              Görsel Yükle
            </button>
          </div>
        </div>

        <button className="w-full py-3 bg-mk-text text-white rounded-btn font-medium hover:bg-mk-text/90 transition-colors shadow-sm">
          Değişiklikleri Kaydet
        </button>

        <div className="border border-mk-border rounded-card p-6 bg-white space-y-3">
          <h3 className="text-sm font-bold text-mk-text">WhatsApp Linkiniz:</h3>
          <div className="flex items-center justify-between gap-4 p-3 bg-mk-bg-subtle border border-mk-border rounded-md">
            <span className="text-sm text-mk-text-secondary truncate">{linkUrl}</span>
            <button 
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-1.5 bg-white border border-mk-border text-mk-text text-sm font-medium rounded-md hover:bg-mk-bg-surface transition-colors flex-shrink-0"
            >
              <Copy className="w-4 h-4" />
              Kopyala
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
