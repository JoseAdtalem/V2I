"use client";

import { motion } from "framer-motion";

interface TypingIndicatorProps {
  tone?: "voice" | "avatar";
  label?: string;
}

export function TypingIndicator({ tone = "voice", label }: TypingIndicatorProps) {
  const dotCls = tone === "voice" ? "bg-white/70" : "bg-genie-mint";

  return (
    <div className="flex items-center gap-2 text-xs text-white/60">
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className={`block h-1.5 w-1.5 rounded-full ${dotCls}`}
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.18,
            }}
          />
        ))}
      </div>
      {label ? <span>{label}</span> : null}
    </div>
  );
}
