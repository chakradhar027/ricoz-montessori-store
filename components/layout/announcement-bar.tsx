"use client";

import React, { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand.config";
import { Sparkles, X } from "lucide-react";

export function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!BRAND_CONFIG.announcement.enabled || !isOpen) return null;

  return (
    <div className="bg-[#EAEFE8] text-charcoal-900 border-b border-[#D8E2D6] px-4 py-2 text-xs md:text-sm font-medium transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 text-center flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-sage-600 hidden sm:inline" />
          <span>{BRAND_CONFIG.announcement.message}</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-charcoal-900/60 hover:text-charcoal-900 p-0.5 ml-2 transition-colors"
          aria-label="Close announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
