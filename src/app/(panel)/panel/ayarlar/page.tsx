import React from "react";
import { COPY } from "@/lib/copy";
import ThemeSelector from "@/components/panel/ThemeSelector";
import SectionVisibility from "@/components/panel/SectionVisibility";
import MusicSelector from "@/components/panel/MusicSelector";
import Link from "next/link";

export default function PanelAyarlarPage() {
  const { basicInfo, time, invitationSettings } = COPY.panel.settings;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-12 pb-24">
      {/* 1. TASARIM SEÇ */}
      <ThemeSelector />

      {/* 2. Temel Bilgiler */}
      <div className="border border-mk-border rounded-card p-6 bg-white space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-mk-text">{basicInfo.title}</h3>
          <Link href="#" className="text-sm text-mk-text-secondary hover:text-mk-text underline">
            HESAP AYARLARI
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary">{basicInfo.brideName}</label>
            <input type="text" defaultValue="İrem" className="w-full px-3 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-mk-text-secondary">{basicInfo.groomName}</label>
            <input type="text" defaultValue="Kaan" className="w-full px-3 py-2 border border-mk-border rounded-input text-sm focus:outline-none focus:border-mk-text focus:ring-1 focus:ring-mk-text transition-shadow" />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-medium text-mk-text-secondary">{basicInfo.weddingDate}</label>
            <input type="text" value="27 Haziran 2026" disabled className="w-full px-3 py-2 border border-mk-border rounded-input text-sm bg-mk-bg-subtle text-mk-text-secondary cursor-not-allowed" />
            <p className="text-xs text-[#E53E3E] font-medium">{basicInfo.lockedDateWarning}</p>
          </div>
        </div>
      </div>

      {/* 3. DÜĞÜN SAATİ */}
      <div className="border border-mk-border rounded-card p-6 bg-white flex items-center justify-between shadow-sm">
        <span className="text-base font-semibold text-mk-text">{time.title}</span>
        <label className="flex items-center gap-3 cursor-pointer">
          <span className="text-sm text-mk-text-secondary">{time.toggle}</span>
          <div className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-mk-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-mk-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mk-text"></div>
          </div>
        </label>
      </div>

      {/* 4. Bilgi Kısımları */}
      <div className="shadow-sm">
        <SectionVisibility />
      </div>

      {/* 5. Davetiye Ayarları */}
      <div className="border border-mk-border rounded-card bg-white overflow-hidden shadow-sm">
        <div className="p-6 border-b border-mk-border bg-mk-bg-surface">
          <h3 className="text-base font-semibold text-mk-text">{invitationSettings.title}</h3>
        </div>
        
        <div className="divide-y divide-mk-border">
          {/* RSVP Ayarları */}
          <div className="p-6 space-y-5">
            <h4 className="text-sm font-semibold tracking-wider text-mk-text-secondary uppercase">{invitationSettings.rsvp.title}</h4>
            <div className="space-y-4">
              {[
                { label: invitationSettings.rsvp.hideForm, checked: false },
                { label: invitationSettings.rsvp.maxTwoGuests, checked: false },
                { label: invitationSettings.rsvp.hideEmail, checked: false },
                { label: invitationSettings.rsvp.addPhone, checked: true },
                { label: invitationSettings.rsvp.hideAllergy, checked: false },
              ].map((setting, i) => (
                <label key={i} className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm text-mk-text group-hover:opacity-80 transition-opacity">{setting.label}</span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={setting.checked} />
                    <div className="w-11 h-6 bg-mk-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-mk-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mk-text"></div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Açılış Efekti */}
          <div className="p-6 space-y-5">
            <h4 className="text-sm font-semibold tracking-wider text-mk-text-secondary uppercase">{invitationSettings.intro.title}</h4>
            <div className="space-y-4">
              {[
                { label: invitationSettings.intro.waxSeal, checked: false },
                { label: invitationSettings.intro.envelope, checked: true },
              ].map((setting, i) => (
                <label key={i} className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm text-mk-text group-hover:opacity-80 transition-opacity">{setting.label}</span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={setting.checked} />
                    <div className="w-11 h-6 bg-mk-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-mk-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mk-text"></div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Monogram Açılışı */}
          <div className="p-6 space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-mk-text-secondary uppercase">{invitationSettings.monogram.title}</h4>
            <div className="p-5 bg-mk-bg-subtle rounded-md border border-mk-border space-y-3 text-center">
              <p className="text-sm text-mk-text-secondary">{invitationSettings.monogram.notFound}</p>
              <button className="px-5 py-2.5 bg-white border border-mk-border rounded-btn text-sm font-medium hover:bg-mk-bg transition-colors shadow-sm text-mk-text">
                {invitationSettings.monogram.contactBtn}
              </button>
            </div>
          </div>

          {/* Müzik Seçimi */}
          <div className="p-6 space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-mk-text-secondary uppercase">{invitationSettings.music.title}</h4>
            <MusicSelector />
          </div>
        </div>
      </div>
    </div>
  );
}
