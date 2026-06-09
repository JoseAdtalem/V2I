"use client";

import { motion } from "framer-motion";
import { ChevronRight, FileText, GraduationCap, Scale, Sparkle } from "lucide-react";

const TOOLS = [
  { id: "summaries", icon: FileText,      label: "Program summaries", blurb: "Quick rundowns of any program" },
  { id: "match",     icon: Sparkle,       label: "Program match",     blurb: "Find what fits your goals" },
  { id: "admissions",icon: GraduationCap, label: "Ask admissions",    blurb: "Requirements, deadlines, aid" },
  { id: "compare",   icon: Scale,         label: "Compare two",       blurb: "Side-by-side, without the sales pitch" },
];

interface AssistantsGridProps {
  onPick: (toolId: string) => void;
  disabled?: boolean;
}

export function AssistantsGrid({ onPick, disabled }: AssistantsGridProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Tools</h3>
        <span className="text-[11px] text-white/50">Tap any to start a scoped chat</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={disabled}
              onClick={() => onPick(t.id)}
              className="glass group flex items-start gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-genie-mint/20 text-genie-mint">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between text-sm font-semibold text-white">
                  {t.label}
                  <ChevronRight className="h-4 w-4 text-white/40 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 block text-[11px] text-white/60">{t.blurb}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
