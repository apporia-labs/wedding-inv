"use client";

import React, { useState, useRef } from "react";
import { COPY } from "@/lib/copy";
import LivePreview from "@/components/panel/LivePreview";
import SectionEditor from "@/components/panel/SectionEditor";
import LayoutEditor from "@/components/panel/LayoutEditor";
import ThemeSelector from "@/components/panel/ThemeSelector";
import { Edit3, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import { DndContext, DragOverlay, pointerWithin, KeyboardSensor, PointerSensor, useSensor, useSensors, DragStartEvent, DragOverEvent, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';

export type BlockId = "hero" | "family" | "countdown" | "photos" | "story" | "venue" | "menu" | "iban";

export interface LayoutConfig {
  themeId: string;
  typography: "vogue" | "boutique";
  fontSize: number;
  colorPalette: "noir" | "stone" | "sage" | "rose";
  blockOrder: BlockId[];
  visibleBlocks: BlockId[];
  sealColor?: "gold" | "rose" | "burgundy" | "emerald";
  paperColor?: "ivory" | "sage" | "blush" | "emerald";
}

export default function DavetiyemClient() {
  const [editorMode, setEditorMode] = useState<"content" | "layout" | "design">("design");
  const [activeSection, setActiveSection] = useState<string | null>("hero");
  const [mobilePanelOpen, setMobilePanelOpen] = useState(true);

  const [layoutConfig, setLayoutConfig] = useState<LayoutConfig>({
    themeId: "carnation-poem",
    typography: "vogue",
    fontSize: 14,
    colorPalette: "sage",
    blockOrder: ["hero", "family", "story", "countdown", "venue", "menu", "photos", "iban"],
    visibleBlocks: ["hero", "family", "countdown", "photos"],
    sealColor: "gold",
    paperColor: "ivory"
  });

  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [activeDragData, setActiveDragData] = useState<any>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [dragOverPosition, setDragOverPosition] = useState<'top' | 'bottom'>('top');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
    setActiveDragData(event.active.data.current);
    setDragOverId(null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    if (!event.over) {
      setDragOverId(null);
      return;
    }
    
    setDragOverId(event.over.id as string);
    
    if (event.over.rect && event.active.rect.current.translated) {
      const overRect = event.over.rect;
      const activeRect = event.active.rect.current.translated;
      
      const activeCenter = activeRect.top + (activeRect.height / 2);
      const overCenter = overRect.top + (overRect.height / 2);
      
      setDragOverPosition(activeCenter > overCenter ? 'bottom' : 'top');
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragId(null);
    setActiveDragData(null);
    setDragOverId(null);
    
    const { active, over } = event;
    if (!over) return;

    // Check if dragging an internal phone block back to the left panel
    const isDroppedOnPalette = over.id === 'palette-container' || over.id.toString().startsWith('palette-');
    if (!active.data.current?.isPaletteItem && isDroppedOnPalette) {
      if (active.id === "hero") return; // Keep hero block indestructible
      setLayoutConfig({
        ...layoutConfig,
        visibleBlocks: layoutConfig.visibleBlocks.filter(id => id !== active.id)
      });
      return;
    }

    // Is it a palette item dropped onto the preview?
    if (active.data.current?.isPaletteItem) {
      const blockId = active.data.current.blockId as BlockId;
      
      // Ensure it was actually dropped over the Live Preview zone
      const isOverLivePreview = over.id === 'live-preview-container' || layoutConfig.blockOrder.includes(over.id as BlockId);
      
      if (isOverLivePreview && !layoutConfig.visibleBlocks.includes(blockId)) {
        let newOrder = [...layoutConfig.blockOrder];
        
        // If dropped over a specific sortable item, insert it there. Otherwise append.
        if (over.id !== 'live-preview-container') {
          // Remove from old position first
          newOrder = newOrder.filter(id => id !== blockId);
          // Recalculate overIndex in the new array to prevent index shifting
          const newOverIndex = newOrder.indexOf(over.id as BlockId);
          
          if (newOverIndex !== -1) {
            const insertIndex = dragOverPosition === 'bottom' ? newOverIndex + 1 : newOverIndex;
            newOrder.splice(insertIndex, 0, blockId);
          } else {
            newOrder.push(blockId);
          }
        } else {
          if (!newOrder.includes(blockId)) newOrder.push(blockId);
        }

        setLayoutConfig({
          ...layoutConfig,
          blockOrder: newOrder,
          visibleBlocks: [...layoutConfig.visibleBlocks, blockId]
        });
      }
      return;
    }

    // Internal reorder logic inside preview
    if (active.id !== over.id) {
      let newOrder = [...layoutConfig.blockOrder];
      
      // Remove the item from its current position
      newOrder = newOrder.filter(id => id !== active.id);
      
      // Find the target index
      const newOverIndex = newOrder.indexOf(over.id as BlockId);
      
      if (newOverIndex !== -1) {
        // If bottom, insert after
        const insertIndex = dragOverPosition === 'bottom' ? newOverIndex + 1 : newOverIndex;
        newOrder.splice(insertIndex, 0, active.id as BlockId);
      } else if (over.id === 'live-preview-container') {
        newOrder.push(active.id as BlockId);
      }

      setLayoutConfig({ ...layoutConfig, blockOrder: newOrder });
    }
  };

  return (
    <DndContext 
      id="panel-dnd-context"
      sensors={sensors} 
      collisionDetection={pointerWithin} 
      onDragStart={handleDragStart} 
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="absolute inset-0 flex flex-col bg-[#F5EDE6] overflow-hidden">
      {/* Warning Banner */}
      <div className="bg-[#FCFBF9] border-b border-[#EFEBE5] px-6 py-2.5 flex items-center justify-center gap-2 flex-shrink-0 z-10 relative hidden md:flex">
        <span className="w-2 h-2 rounded-full bg-[#1A1514] animate-pulse shadow-[0_0_8px_rgba(26,21,20,0.3)]"></span>
        <p className="text-[11px] uppercase tracking-widest font-bold text-[#1A1514]">
          {COPY.panel.liveSync}
        </p>
      </div>

      <div className="flex flex-1 min-h-0 relative">
        
        {/* Mobile View */}
        <div className="md:hidden flex flex-col w-full h-full bg-white">
          
          {/* Top Preview Area */}
          <div className={cn(
            "w-full relative transition-all duration-300",
            mobilePanelOpen ? "h-[45dvh]" : "h-[calc(100dvh-85px)]"
          )}>
            <div className="absolute inset-0">
              <LivePreview 
                activeSection={activeSection} 
                onSectionClick={(id) => {
                   setActiveSection(id);
                   setMobilePanelOpen(true);
                   setEditorMode("content");
                }}
                onRemoveSection={(id) => {
                   setLayoutConfig(prev => ({ ...prev, visibleBlocks: prev.visibleBlocks.filter(b => b !== id) }));
                }}
                layoutConfig={layoutConfig}
                dragOverId={dragOverId}
                dragOverPosition={dragOverPosition}
                isDraggingItem={!!activeDragId}
              />
            </div>

            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <div className="bg-black/5 backdrop-blur-md px-4 py-2 rounded-full border border-black/5 flex items-center gap-2 shadow-sm">
                 <span className="w-1.5 h-1.5 rounded-full bg-[#1A1514] animate-pulse"></span>
                 <span className="text-[9px] font-bold uppercase tracking-widest text-[#1A1514]">Canlı Önizleme</span>
              </div>
            </div>
          </div>

          {/* Bottom Panel (Canva-style Sheet) */}
          <div className={cn(
            "w-full flex flex-col bg-[#FCFBF9] border-t border-[#EFEBE5] shadow-[0_-12px_50px_rgba(0,0,0,0.12)] transition-all duration-300 ease-in-out z-50 rounded-t-[2rem] overflow-hidden",
            mobilePanelOpen ? "h-[55dvh]" : "h-[85px]"
          )}>
            {/* Draggable Handle area / Toggle */}
            <div 
              className="w-full flex flex-col items-center justify-center pt-4 pb-2 cursor-pointer flex-shrink-0"
              onClick={() => setMobilePanelOpen(!mobilePanelOpen)}
            >
              <div className="w-12 h-1.5 bg-stone-300 rounded-full mb-2"></div>
            </div>

            {/* Mode Toggle Header */}
            <div className="px-6 pb-4 bg-[#FCFBF9] flex-shrink-0">
               <div className="bg-[#F5EDE6] p-1 rounded-sm flex items-center justify-between">
                  <button 
                    onClick={() => {
                      setEditorMode("design");
                      if (!mobilePanelOpen) setMobilePanelOpen(true);
                    }}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center",
                      editorMode === "design" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"
                    )}
                  >
                    Tasarım
                  </button>
                  <button 
                    onClick={() => {
                      setEditorMode("content");
                      if (!mobilePanelOpen) setMobilePanelOpen(true);
                    }}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center",
                      editorMode === "content" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"
                    )}
                  >
                    İçerik
                  </button>
                  <button 
                    onClick={() => {
                      setEditorMode("layout");
                      if (!mobilePanelOpen) setMobilePanelOpen(true);
                    }}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center",
                      editorMode === "layout" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"
                    )}
                  >
                    Mizanpaj
                  </button>
               </div>
            </div>

            {/* Editor Content - Only visible when open */}
            <div className={cn("flex-1 overflow-y-auto custom-scrollbar relative bg-[#FCFBF9] min-h-0", !mobilePanelOpen && "hidden")}>
              {editorMode === "design" ? (
                <div className="p-6 md:p-10 lg:p-14 space-y-10 md:space-y-16">
                  <div className="pb-6 md:pb-8 border-b border-stone-100">
                    <h2 className="text-4xl md:text-[3.5rem] leading-none font-heading font-light text-stone-900 tracking-tight">
                      Tasarım
                    </h2>
                    <p className="mt-2 md:mt-4 text-[9px] font-body uppercase tracking-[0.25em] text-stone-400 font-bold">
                      Stil, Tema ve Tipografi
                    </p>
                  </div>
                  <ThemeSelector layoutConfig={layoutConfig} setLayoutConfig={setLayoutConfig} />
                </div>
              ) : editorMode === "layout" ? (
                <LayoutEditor layoutConfig={layoutConfig} setLayoutConfig={setLayoutConfig} />
              ) : (
              <SectionEditor activeSection={activeSection} />
              )}
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden md:flex w-[420px] lg:w-[480px] h-full flex-shrink-0 bg-[#FCFBF9] border-r border-[#EFEBE5] flex-col z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
          {/* Mode Toggle Header */}
          <div className="p-6 border-b border-[#EFEBE5] bg-white flex-shrink-0">
             <div className="bg-[#F5EDE6] p-1 rounded-sm flex items-center justify-between">
                <button
                  onClick={() => setEditorMode("design")}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center ${editorMode === "design" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"}`}
                >
                  Tasarım
                </button>
                <button 
                  onClick={() => setEditorMode("content")}
                  className={cn(
                    "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center",
                    editorMode === "content" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"
                  )}
                >
                  İçerik
                </button>
                <button
                  onClick={() => setEditorMode("layout")}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all text-center ${editorMode === "layout" ? "bg-[#1A1514] text-white shadow-sm" : "text-[#8C8276] hover:text-[#1A1514]"}`}
                >
                  Mizanpaj
                </button>
             </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {editorMode === "design" ? (
              <div className="p-6 md:p-10 lg:p-14 space-y-10 md:space-y-16">
                <div className="pb-6 md:pb-8 border-b border-stone-100">
                  <h2 className="text-4xl md:text-[3.5rem] leading-none font-heading font-light text-stone-900 tracking-tight">
                    Tasarım
                  </h2>
                  <p className="mt-2 md:mt-4 text-[9px] font-body uppercase tracking-[0.25em] text-stone-400 font-bold">
                    Stil, Tema ve Tipografi
                  </p>
                </div>
                <ThemeSelector layoutConfig={layoutConfig} setLayoutConfig={setLayoutConfig} />
              </div>
            ) : editorMode === "layout" ? (
              <LayoutEditor layoutConfig={layoutConfig} setLayoutConfig={setLayoutConfig} />
            ) : (
              <SectionEditor activeSection={activeSection} />
            )}
          </div>
        </div>

        {/* Desktop: Right Side Live Preview Container */}
        <div className="hidden md:flex flex-1 p-8 overflow-y-auto overflow-x-hidden relative min-h-0 custom-scrollbar">
          <div className="m-auto w-[360px] h-[780px] lg:w-[390px] lg:h-[844px] bg-white shadow-[0_40px_100px_rgba(26,21,20,0.08)] rounded-[3rem] border border-[#EFEBE5] relative flex-shrink-0 ring-8 ring-white/50">
            {/* Notch mock */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30%] max-w-[120px] h-[26px] bg-[#F5EDE6] rounded-b-3xl z-50"></div>
            
            <div className="absolute inset-0 rounded-[2.8rem] overflow-hidden bg-white">
              <LivePreview 
                activeSection={activeSection} 
                onSectionClick={setActiveSection} 
                onRemoveSection={(id) => {
                   setLayoutConfig(prev => ({ ...prev, visibleBlocks: prev.visibleBlocks.filter(b => b !== id) }));
                }}
                layoutConfig={layoutConfig}
                dragOverId={dragOverId}
                dragOverPosition={dragOverPosition}
                isDraggingItem={!!activeDragId}
              />
            </div>
          </div>
          </div>
        </div>
      </div>
      
      <DragOverlay dropAnimation={null}>
        {activeDragId ? (
          <div className="w-[300px] p-4 border bg-white shadow-2xl flex items-center justify-between opacity-95 scale-105 rounded border-stone-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-800"></span>
              <span className="font-heading text-lg text-stone-800">
                {activeDragData?.name || "Bölüm"}
              </span>
            </div>
            <span className="text-[10px] font-bold tracking-widest text-[#B2A8A1] uppercase">Sürükle</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
