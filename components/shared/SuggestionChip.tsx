"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export interface SuggestionChipProps {
  label: ReactNode;
  onClick: () => void;
  tone?: "voice" | "avatar";
  size?: "sm" | "md";
  disabled?: boolean;
}

export function SuggestionChip({
  label,
  onClick,
  tone = "voice",
  size = "md",
  disabled,
}: SuggestionChipProps) {
  const base =
    "rounded-full font-medium transition-colors whitespace-nowrap border backdrop-blur-md disabled:opacity-40 disabled:cursor-not-allowed";
  const sz = size === "sm" ? "text-xs px-3 py-1.5" : "text-sm px-4 py-2";
  const toneCls =
    tone === "voice"
      ? "border-white/15 bg-white/5 text-white/90 hover:bg-white/10"
      : "border-genie-mint/30 bg-genie-mint/10 text-white hover:bg-genie-mint/20";

  return (
    <motion.button
      type="button"
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sz} ${toneCls}`}
    >
      {label}
    </motion.button>
  );
}
