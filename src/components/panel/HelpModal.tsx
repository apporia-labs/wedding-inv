"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, PlusSquare, AlignLeft, Image as ImageIcon, Music, Link as LinkIcon, UserPlus, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const WhatsAppIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

export default function HelpModal({ onClose }: { onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-stone-900/30 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden m-4 relative z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-stone-100">
          <h2 className="text-xl font-medium text-stone-900 font-heading">Nasıl kullanılır?</h2>
          <button onClick={onClose} className="p-1.5 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors outline-none focus:ring-2 focus:ring-stone-200">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-5 space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar">
          <AccordionItem 
            icon={PlusSquare} 
            title="Bilgi bloklarını ekleme ve çıkarma" 
            content="Panelin sol menüsündeki 'Bloklar' sekmesinden istediğiniz blokları sürükleyip bırakarak davetiyenize ekleyebilir veya çıkarabilirsiniz."
          />
          <AccordionItem 
            icon={AlignLeft} 
            title="Metin düzenleme" 
            content="Davetiyedeki herhangi bir metnin üzerine tıklayarak hemen sağ taraftaki panelden veya üzerine çift tıklayarak doğrudan düzenleyebilirsiniz."
          />
          <AccordionItem 
            icon={ImageIcon} 
            title="Fotoğraf yükleme" 
            content="Fotoğraf bloklarında bulunan görsel alanlarına tıklayıp, kendi fotoğraflarınızı kolayca yükleyebilir ve yerleşimini ayarlayabilirsiniz."
          />
          <AccordionItem 
            icon={Music} 
            title="Müzik ekleme" 
            content="Sol menüdeki 'Ayarlar' sekmesinden davetiyenize arka planda çalacak bir şarkı seçebilir veya kendi ses dosyanızı yükleyebilirsiniz."
          />
          <AccordionItem 
            icon={LinkIcon} 
            title="Paylaşım linki alma" 
            content="Tasarımınızı tamamladıktan sonra üstteki menüden yayınlayarak size özel davetiye linkinizi alıp misafirlerinizle paylaşabilirsiniz."
          />
          <AccordionItem 
            icon={UserPlus} 
            title="Misafir yönetimi" 
            content="Gelen yanıtları (LCV/RSVP) panelden anlık olarak takip edebilir, kimlerin katılacağını liste halinde görebilirsiniz."
          />
        </div>

        <div className="p-5 bg-stone-50 border-t border-stone-200">
          <a href="https://wa.me/905555555555" target="_blank" rel="noreferrer" className="w-full py-3.5 bg-[#25D366] text-white rounded-lg font-medium hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2.5 shadow-sm">
            <WhatsAppIcon />
            WhatsApp'tan ulaşın
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

function AccordionItem({ icon: Icon, title, content }: { icon: any; title: string; content: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-stone-200 rounded-lg overflow-hidden transition-all duration-200 bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full p-4 text-left hover:bg-stone-50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-stone-200"
      >
        <span className="flex items-center gap-3 text-sm font-medium text-stone-900">
          <Icon className="w-4 h-4 text-stone-500" />
          {title}
        </span>
        <span className="text-stone-400">
          <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isOpen && "rotate-180")} />
        </span>
      </button>
      <div 
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="p-4 pt-0 text-sm text-stone-600 bg-stone-50 border-t border-stone-100 leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
}
