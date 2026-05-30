import React from "react";
import type { SectionId } from "@/types/invitation";
import { COPY } from "@/lib/copy";

export default function SectionEditor({ activeSection }: { activeSection: string | null }) {
  if (!activeSection) {
    return (
      <div className="flex items-center justify-center h-full p-8 text-center text-mk-text-muted">
        <p>Düzenlemek için önizleme üzerinden bir bölüme tıklayın.</p>
      </div>
    );
  }

  const renderForm = () => {
    switch (activeSection) {
      case "hero":
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Karşılama Cümlesi</label>
              <textarea 
                rows={2} 
                defaultValue="MUTLULUĞUMUZU PAYLAŞMAYA DAVETLİSİNİZ." 
                className="w-full py-3 border-b border-stone-200 bg-transparent text-[15px] resize-none focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium placeholder:text-stone-300"
              />
            </div>
          </div>
        );
      case "family":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Gelin Anne</label>
                <input type="text" defaultValue="AYŞE ÖKSÜZOĞLU" className="w-full py-2 border-b border-stone-200 bg-transparent text-[14px] focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Gelin Baba</label>
                <input type="text" defaultValue="AHMET ÖKSÜZOĞLU" className="w-full py-2 border-b border-stone-200 bg-transparent text-[14px] focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Damat Anne</label>
                <input type="text" defaultValue="AYŞEGÜL TARHAN" className="w-full py-2 border-b border-stone-200 bg-transparent text-[14px] focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Damat Baba</label>
                <input type="text" defaultValue="ENGİN ÖZTÜRK" className="w-full py-2 border-b border-stone-200 bg-transparent text-[14px] focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium" />
              </div>
            </div>
          </div>
        );
      case "countdown":
        return (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Başlık Metni</label>
              <input type="text" defaultValue="Geri Sayım" className="w-full py-3 border-b border-stone-200 bg-transparent text-[15px] focus:outline-none focus:border-stone-800 transition-colors text-stone-800 font-medium" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Düğün Tarihi</label>
              <input type="text" value="27 Haziran 2026" disabled className="w-full py-3 border-b border-stone-100 bg-transparent text-[15px] text-stone-400 font-medium cursor-not-allowed" />
            </div>
          </div>
        );
      case "photos":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[9px] font-body tracking-[0.25em] text-stone-400 font-bold uppercase">Fotoğraflar (Sürükle bırak)</label>
              <div className="w-full h-[140px] border border-stone-200 bg-stone-50 flex flex-col items-center justify-center text-stone-400 hover:border-stone-400 hover:text-stone-600 transition-colors cursor-pointer">
                <span className="text-2xl mb-1 font-light">+</span>
                <span className="text-[10px] font-body uppercase tracking-widest font-bold">Görsel Yükle</span>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <p className="text-sm text-mk-text-secondary">Bu alan için form yapısı henüz hazırlanmadı.</p>
        );
    }
  };

  const getSectionTitle = (id: string) => {
    const titles: Record<string, string> = {
      hero: "Üst Yazı",
      family: "Aile Bilgisi",
      countdown: "Geri Sayım",
      photos: "Fotoğraflar"
    };
    return titles[id] || "Bölüm Ayarları";
  };

  return (
    <div className="p-6 md:p-10 lg:p-14 space-y-8 md:space-y-12">
      <div className="pb-6 md:pb-8 border-b border-stone-100">
        <h2 className="text-4xl md:text-[3.5rem] leading-none font-heading font-light text-stone-900 tracking-tight">
          {getSectionTitle(activeSection)}
        </h2>
        <p className="mt-4 text-[9px] font-body uppercase tracking-[0.25em] text-stone-400 font-bold">
          Değişiklikleriniz anında yansır
        </p>
      </div>

      <div className="space-y-6">
        {renderForm()}
      </div>
    </div>
  );
}
