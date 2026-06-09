"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Suggestion } from "@/lib/types";

interface VoiceSuggestionChipsProps {
  suggestions: Suggestion[];
  disabled: boolean;
  onPick: (s: Suggestion) => void;
  /** Stack buttons vertically full-width instead of wrapping horizontally */
  vertical?: boolean;
}

export function VoiceSuggestionChips({
  suggestions,
  disabled,
  onPick,
  vertical = false,
}: VoiceSuggestionChipsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        flexWrap: vertical ? "nowrap" : "wrap",
        gap: vertical ? 10 : 6,
        justifyContent: vertical ? "stretch" : "center",
        width: "100%",
        padding: vertical ? "4px 0 2px" : undefined,
      }}
    >
      {suggestions.map((s, i) => (
        s.imageUrl
          ? <ImageCard key={s.id} s={s} i={i} disabled={disabled} onPick={onPick} />
          : <ChipButton key={s.id} s={s} i={i} disabled={disabled} vertical={vertical} onPick={onPick} />
      ))}
    </div>
  );
}

/* ── Plain chip / vertical button ─────────────────────────── */
function ChipButton({
  s, i, disabled, vertical, onPick,
}: { s: Suggestion; i: number; disabled: boolean; vertical: boolean; onPick: (s: Suggestion) => void }) {
  return (
    <motion.button
      type="button"
      initial={vertical ? { opacity: 0, x: 80 } : { opacity: 0, y: 6 }}
      animate={vertical ? { opacity: 1, x: 0  } : { opacity: 1, y: 0 }}
      transition={
        vertical
          ? { delay: i * (0.70 + 0.25), duration: 0.70, ease: [0.22, 0.61, 0.36, 1] }
          : { delay: i * 0.07, duration: 0.22, ease: "easeOut" }
      }
      whileTap={disabled ? undefined : { scale: 0.97 }}
      whileHover={disabled ? undefined : { scale: vertical ? 1.01 : 1.02 }}
      onClick={() => !disabled && onPick(s)}
      disabled={disabled}
      style={{
        width: vertical ? "100%" : undefined,
        border: "1px solid rgba(0,168,200,0.35)",
        background: "rgba(0,133,163,0.15)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        color: "rgba(255,255,255,0.88)",
        borderRadius: vertical ? "12px" : "999px",
        padding: vertical ? "14px 18px" : "8px 16px",
        fontSize: vertical ? 16 : 15,
        fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        whiteSpace: vertical ? "pre-wrap" : "nowrap",
        textAlign: "left",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        fontFamily: "inherit",
        lineHeight: 1.4,
      }}
    >
      {s.label}
    </motion.button>
  );
}

/* ── Rich image card ───────────────────────────────────────── */
function ImageCard({
  s, i, disabled, onPick,
}: { s: Suggestion; i: number; disabled: boolean; onPick: (s: Suggestion) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * (0.70 + 0.25), duration: 0.70, ease: [0.22, 0.61, 0.36, 1] }}
      style={{
        width: "100%",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid rgba(0,168,200,0.25)",
        background: "linear-gradient(180deg, rgba(0,20,32,0.82) 0%, rgba(0,30,44,0.92) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(0,200,220,0.08)",
      }}
    >
      {/* Image banner */}
      <div style={{ position: "relative", width: "100%", height: "168px", overflow: "hidden" }}>
        <Image
          src={s.imageUrl!}
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center 35%" }}
          sizes="400px"
        />
        {/* Gradient fade from image into card body */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 40%, rgba(0,20,32,0.85) 100%)",
          }}
        />
      </div>

      {/* Card body */}
      <div style={{ padding: "14px 16px 16px" }}>
        <p
          style={{
            margin: "0 0 14px",
            fontSize: 17,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.88)",
            whiteSpace: "pre-wrap",
            fontFamily: "inherit",
          }}
        >
          {s.label}
        </p>

        {/* CTA button */}
        <motion.button
          type="button"
          whileTap={disabled ? undefined : { scale: 0.95 }}
          whileHover={disabled ? undefined : { scale: 1.02 }}
          onClick={() => !disabled && onPick(s)}
          disabled={disabled}
          style={{
            width: "100%",
            padding: "10px 0",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(135deg, #0085a3 0%, #00a887 100%)",
            color: "#fff",
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.03em",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
            boxShadow: "0 0 14px rgba(0,160,200,0.4), 0 3px 10px rgba(0,0,0,0.3)",
            fontFamily: "inherit",
          }}
        >
          {s.ctaLabel ?? "Select"}
        </motion.button>
      </div>
    </motion.div>
  );
}
