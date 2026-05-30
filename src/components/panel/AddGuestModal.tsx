"use client";

import React from "react";
import { X } from "lucide-react";

export default function AddGuestModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-mk-text/30 backdrop-blur-[2px]">
      <div className="w-full max-w-sm bg-white rounded-card shadow-dropdown overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-mk-border">
          <h2 className="text-lg font-medium text-mk-text">Misafir ekle</h2>
          <button onClick={onClose} className="p-1 text-mk-text-secondary hover:text-mk-text transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-sm text-mk-text-secondary">
            Davet listenizi önceden hazırlamak veya manuel olarak misafir eklemek için kullanabilirsiniz.
          </p>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-mk-text-secondary uppercase">Ad Soyad</label>
              <input 
                type="text" 
                placeholder="Örn: Ayşe Yılmaz" 
                className="w-full px-3 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow" 
                autoFocus
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-mk-text-secondary uppercase">Durum</label>
              <select className="w-full px-3 py-2 border border-mk-border rounded-input text-sm bg-white focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow">
                <option value="pending">Beklemede</option>
                <option value="attending">Katılacak</option>
                <option value="declined">Reddetti</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-4 bg-mk-bg-surface border-t border-mk-border flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-mk-text-secondary hover:text-mk-text transition-colors"
          >
            İptal
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-mk-text text-white rounded-btn text-sm font-medium hover:bg-mk-text/90 transition-colors"
          >
            Ekle
          </button>
        </div>
      </div>
    </div>
  );
}
