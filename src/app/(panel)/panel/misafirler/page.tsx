import React from "react";
import GuestStats from "@/components/panel/GuestStats";
import GuestList from "@/components/panel/GuestList";

export default function PanelMisafirlerPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-24">
      <GuestStats />
      <GuestList />
    </div>
  );
}
