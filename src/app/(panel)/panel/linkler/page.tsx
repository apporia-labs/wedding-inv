import React from "react";
import OGPreviewEditor from "@/components/panel/OGPreviewEditor";

export default function PanelLinklerPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-24">
      <div>
        <h2 className="text-xl font-heading font-semibold text-mk-text mb-1 tracking-wide">
          Link & Paylaşım Ayarları
        </h2>
        <p className="text-sm text-mk-text-secondary">
          Davetiyenizi WhatsApp'ta veya sosyal medyada paylaşırken görünecek olan önizleme kartını buradan düzenleyebilirsiniz.
        </p>
      </div>

      <OGPreviewEditor />
    </div>
  );
}
