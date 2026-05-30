"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GripVertical, Trash2 } from "lucide-react";
import { useDroppable, useDraggable } from '@dnd-kit/core';
import type { LayoutConfig, BlockId } from "@/app/(panel)/panel/DavetiyemClient";
import { getTheme } from "@/themes";
import { themeToCssVars } from "@/themes/utils";
import { DEMO_INVITATIONS } from "@/constants/demo-invitations";
import { SectionRenderer } from "@/components/invitation/SectionRenderer";
import type { SectionId } from "@/types/invitation";

interface LivePreviewProps {
  activeSection: string | null;
  onSectionClick: (id: string) => void;
  onRemoveSection?: (id: string) => void;
  layoutConfig: LayoutConfig;
  dragOverId?: string | null;
  dragOverPosition?: 'top' | 'bottom';
  isDraggingItem?: boolean;
}

function LivePreviewSection({ id, onRemove, children }: { id: string, onRemove?: (id: string) => void, children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef: setDraggableRef, isDragging } = useDraggable({
    id,
    data: { isLivePreviewItem: true, blockId: id, name: id }
  });

  const { setNodeRef: setDroppableRef } = useDroppable({
    id
  });

  const setNodeRef = (node: HTMLElement | null) => {
    setDraggableRef(node);
    setDroppableRef(node);
  };

  const style = {
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 50 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group w-full">
      {/* Desktop Controls: Only visible on hover */}
      <div className="hidden md:flex absolute top-4 left-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity items-center gap-2">
        <div 
          {...attributes} 
          {...listeners}
          className="bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg cursor-grab hover:bg-white text-stone-500 hover:text-stone-900 border border-stone-200"
        >
          <GripVertical className="w-5 h-5" />
        </div>
        {id !== "hero" && onRemove && (
          <button 
            onClick={() => onRemove(id)}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg cursor-pointer hover:bg-red-50 text-stone-500 hover:text-red-600 border border-stone-200 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export default function LivePreview({ activeSection, onSectionClick, onRemoveSection, layoutConfig, dragOverId, dragOverPosition, isDraggingItem }: LivePreviewProps) {
  
  // Make the entire container droppable
  const { setNodeRef: setContainerRef } = useDroppable({
    id: 'live-preview-container'
  });

  // Fetch real theme and mock invitation
  const baseInvitation = DEMO_INVITATIONS[layoutConfig.themeId] || DEMO_INVITATIONS["carnation-poem"];
  const theme = getTheme(baseInvitation.themeId);
  const baseThemeStyle = themeToCssVars(theme);

  // Dynamic overrides based on user selection in Studio
  const paletteOverrides = {
    noir: { 
      "--theme-color-background": "#FFFFFF", 
      "--inv-bg": "#FFFFFF", 
      "--inv-bg-alt": "#F7F7F7",
      "--inv-text-primary": "#1A1A1A",
      "--inv-text-secondary": "#1A1A1A",
      "--inv-accent": "#555555",
      "--inv-border": "#E5E5E5"
    },
    stone: {
      "--theme-color-background": "#F5EDE6",
      "--inv-bg": "#F5EDE6",
      "--inv-bg-alt": "#EFE6DE",
      "--inv-text-primary": "#4A4240",
      "--inv-text-secondary": "#4A4240",
      "--inv-accent": "#8C7D6E",
      "--inv-border": "#D5C9B3"
    },
    sage: {
      "--theme-color-background": "#FDFBF7",
      "--inv-bg": "#FDFBF7",
      "--inv-bg-alt": "#F7F2EA",
      "--inv-text-primary": "#2E2825",
      "--inv-text-secondary": "#2E2825",
      "--inv-accent": "#8FA68E",
      "--inv-border": "#EAE3D9"
    },
    rose: {
      "--theme-color-background": "#FBF8F6",
      "--inv-bg": "#FBF8F6",
      "--inv-bg-alt": "#F2EAE7",
      "--inv-text-primary": "#4A3B38",
      "--inv-text-secondary": "#4A3B38",
      "--inv-accent": "#B89B96",
      "--inv-border": "#E6D5D1"
    }
  };

  const typographyOverrides = {
    vogue: {
      "--theme-font-display": '"Playfair Display", serif',
      "--inv-font-display": '"Playfair Display", serif',
      "--theme-font-body": '"Inter", sans-serif',
      "--inv-font-body": '"Inter", sans-serif',
    },
    boutique: {
      "--theme-font-display": '"Cormorant Garamond", serif',
      "--inv-font-display": '"Cormorant Garamond", serif',
      "--theme-font-body": '"Lora", serif',
      "--inv-font-body": '"Lora", serif',
    }
  };

  const scaleRatio = layoutConfig.fontSize / 15;

  const sealColorGradients = {
    gold: "radial-gradient(circle at 35% 35%, #FFF2CC 0%, #D4AF37 40%, #B58A18 75%, #6E530C 100%)",
    rose: "radial-gradient(circle at 35% 35%, #FBF0EF 0%, #D49C95 40%, #B87E76 75%, #704741 100%)",
    burgundy: "radial-gradient(circle at 35% 35%, #F4D3DE 0%, #801C3C 40%, #5E0C25 75%, #30020F 100%)",
    emerald: "radial-gradient(circle at 35% 35%, #E3FAF4 0%, #157F64 40%, #0F634D 75%, #053327 100%)"
  } as const;

  const paperColorGradients = {
    ivory: "linear-gradient(135deg, #FAF6EE 0%, #E6DFD0 100%)",
    sage: "linear-gradient(135deg, #F4F7F4 0%, #CCD7CC 100%)",
    blush: "linear-gradient(135deg, #FCF5F5 0%, #DEC1C1 100%)",
    emerald: "linear-gradient(135deg, #F4FAF7 0%, #CDDDD5 100%)"
  } as const;

  const themeStyle = {
    ...baseThemeStyle,
    ...paletteOverrides[layoutConfig.colorPalette],
    ...typographyOverrides[layoutConfig.typography],
    "--inv-envelope-seal-bg": sealColorGradients[layoutConfig.sealColor ?? "gold"],
    "--inv-envelope-paper-bg": paperColorGradients[layoutConfig.paperColor ?? "ivory"],
    // The zoom property scales everything inside the preview perfectly for WebKit/Blink
    zoom: scaleRatio,
  } as React.CSSProperties & Record<string, string | number>;

  const renderSection = (id: BlockId) => {
    return (
      <div className="relative group w-full" onClick={() => onSectionClick(id)}>
        {/* Hover/Active overlay for selection */}
        {activeSection === id && (
          <div className="absolute inset-0 border-2 border-stone-900 z-10 pointer-events-none transition-opacity group-hover:opacity-0" />
        )}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-stone-300 z-10 pointer-events-none transition-colors" />
        
        {/* Section Badge */}
        <SectionBadge id={id} label={id.toUpperCase()} activeSection={activeSection} onClick={onSectionClick} />

        {/* Real Component */}
        <div className="pointer-events-none w-full bg-[var(--inv-bg)]">
          <SectionRenderer 
            invitation={baseInvitation} 
            mode="live" 
            sectionId={id as SectionId} 
            theme={theme} 
          />
        </div>
      </div>
    );
  };

  const visibleBlocks = layoutConfig.blockOrder.filter(id => layoutConfig.visibleBlocks.includes(id));

  return (
    <div className="h-full bg-[#FCFBF9] relative flex flex-col">
      {/* Load the Google font for the theme AND overrides */}
      <link rel="stylesheet" href={theme.fonts.googleFontsUrl} />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;500&family=Lora:ital,wght@0,400;1,400&display=swap" rel="stylesheet" />
      
      <div 
        ref={setContainerRef}
        id="live-preview-scroll-container"
        className={`w-full h-full overflow-y-auto overflow-x-hidden font-body relative scrollbar-hide transition-colors duration-500 bg-[var(--inv-bg)]`}
        style={{ ...themeStyle, containerType: 'size' }}
      >
        {visibleBlocks.length === 0 && (
           <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm tracking-widest uppercase">
              Boş Davetiye
           </div>
        )}
        
        {visibleBlocks.map(id => (
          <React.Fragment key={id}>
            {/* Top Drop Indicator Line */}
            {dragOverId === id && dragOverPosition === 'top' && isDraggingItem && (
               <div className="w-full h-1.5 bg-stone-900 shadow-[0_0_15px_rgba(26,21,20,0.4)] relative z-50"></div>
            )}
            
            <LivePreviewSection id={id} onRemove={onRemoveSection}>
              {renderSection(id)}
            </LivePreviewSection>
            
            {/* Bottom Drop Indicator Line */}
            {dragOverId === id && dragOverPosition === 'bottom' && isDraggingItem && (
               <div className="w-full h-1.5 bg-stone-900 shadow-[0_0_15px_rgba(26,21,20,0.4)] relative z-50"></div>
            )}
          </React.Fragment>
        ))}
        
        {/* Drop Indicator for the end of the list */}
        {dragOverId === 'live-preview-container' && isDraggingItem && (
           <div className="w-full h-1.5 bg-stone-900 shadow-[0_0_15px_rgba(26,21,20,0.4)] relative z-50 mt-4"></div>
        )}
      </div>
    </div>
  );
}
      


function SectionBadge({ id, label, activeSection, onClick }: { id: string, label: string, activeSection: string | null, onClick: (id: string) => void }) {
  const isActive = activeSection === id;
  return (
    <button 
      onClick={(e) => {
        e.stopPropagation();
        onClick(id);
      }}
      className={cn(
        "absolute top-4 right-4 z-20 px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wider transition-all duration-200 shadow-sm",
        isActive 
          ? "bg-[#4A4240] text-white border border-[#4A4240] scale-105" 
          : "bg-white/90 backdrop-blur-sm text-[#4A4240] border border-[#EAE3D9] hover:bg-[#FDFBF7]"
      )}
    >
      {label}
    </button>
  );
}
