"use client";

import { motion } from "framer-motion";
import { Mic, Square } from "lucide-react";

interface VoiceSoundWaveBarProps {
  /** Bars animate when true (student audio playing OR manual mic on) */
  active: boolean;
  /** User manually toggled mic — changes button color + shows Stop icon */
  micActive?: boolean;
  onMicClick?: () => void;
}

const ALL_BARS = Array.from({ length: 30 }, (_, i) => i);

export function VoiceSoundWaveBar({ active, micActive = false, onMicClick }: VoiceSoundWaveBarProps) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "72px",
        borderRadius: "999px",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(0,0,0,0.28)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* ── Full-width wave bars (behind mic button) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          padding: "0 14px",
        }}
      >
        {ALL_BARS.map((i) => (
          <Bar key={i} index={i} active={active} />
        ))}
      </div>

      {/* ── Mic button — floats centered on top of bars ── */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 2,
        }}
      >
        <motion.button
          type="button"
          onClick={onMicClick}
          whileTap={{ scale: 0.88 }}
          animate={micActive ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={micActive ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" } : {}}
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: micActive
              ? "linear-gradient(135deg, #fdb71a 0%, #f97316 100%)"
              : "linear-gradient(135deg, #0085a3 0%, #00a887 100%)",
            boxShadow: micActive
              ? "0 0 0 3px rgba(253,183,26,0.4), 0 0 22px rgba(253,183,26,0.55), 0 4px 14px rgba(0,0,0,0.5)"
              : "0 0 0 3px rgba(0,133,163,0.35), 0 0 14px rgba(0,133,163,0.4),  0 4px 14px rgba(0,0,0,0.4)",
            color: "#fff",
          }}
          aria-label={micActive ? "Stop recording" : "Tap to speak"}
        >
          {micActive
            ? <Square style={{ width: 24, height: 24 }} />
            : <Mic    style={{ width: 26, height: 26 }} />}
        </motion.button>
      </div>
    </div>
  );
}

function Bar({ index, active }: { index: number; active: boolean }) {
  // Bars near the centre (index ~15) get slightly more height variation
  const mid      = Math.abs(index - 14.5) / 15;       // 0 at centre, 1 at edges
  const maxH     = active ? 28 + (1 - mid) * 14 : 4;  // centre bars taller
  const minH     = active ? 4  : 4;

  return (
    <motion.span
      animate={
        active
          ? {
              height: [minH, maxH * (0.5 + 0.5 * Math.random()), minH + 4, maxH, minH],
              opacity: [0.5, 1, 0.6, 0.95, 0.5],
            }
          : { height: 4, opacity: 0.16 }
      }
      transition={
        active
          ? {
              duration: 0.55 + (index % 5) * 0.09,
              repeat: Infinity,
              delay: index * 0.035,
              ease: "easeInOut",
            }
          : { duration: 0.35 }
      }
      style={{
        display: "inline-block",
        width: "3px",
        borderRadius: "999px",
        background: active
          ? "linear-gradient(to top, rgba(108,92,231,0.7), rgba(224,64,106,1))"
          : "linear-gradient(to top, rgba(108,92,231,0.3), rgba(224,64,106,0.4))",
        minHeight: 4,
        maxHeight: 42,
        flexShrink: 0,
      }}
    />
  );
}
