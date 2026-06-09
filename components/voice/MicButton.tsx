"use client";

import { motion } from "framer-motion";
import { Mic, Square } from "lucide-react";
import type { EngineState } from "@/lib/types";

interface MicButtonProps {
  state: EngineState;
  onClick: () => void;
  disabled?: boolean;
  size?: "md" | "lg";
}

export function MicButton({ state, onClick, disabled, size = "md" }: MicButtonProps) {
  const active = state === "listening";
  const lg = size === "lg";

  return (
    <div className="relative">
      {active ? (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-aura-magenta/40"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
      <motion.button
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.04 }}
        onClick={onClick}
        disabled={disabled}
        className={`relative flex items-center justify-center rounded-full text-white shadow-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
          lg ? "h-20 w-20" : "h-16 w-16"
        } ${
          active
            ? "bg-gradient-to-br from-aura-rose to-aura-magenta"
            : "bg-gradient-to-br from-aura-violet to-aura-indigo hover:brightness-110"
        }`}
        aria-label={active ? "Stop" : "Tap to suggest"}
        type="button"
      >
        {active ? (
          <Square className={lg ? "h-7 w-7" : "h-6 w-6"} />
        ) : (
          <Mic className={lg ? "h-7 w-7" : "h-6 w-6"} />
        )}
      </motion.button>
    </div>
  );
}
