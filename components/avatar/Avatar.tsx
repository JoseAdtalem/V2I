"use client";

import { motion } from "framer-motion";
import type { AvatarExpression } from "@/lib/types";

interface AvatarProps {
  expression: AvatarExpression;
  size?: number;
  showGlow?: boolean;
}

export function Avatar({ expression, size = 180, showGlow = true }: AvatarProps) {
  const isEnergetic = expression === "happy" || expression === "celebrating";
  const glowOpacity =
    expression === "thinking"
      ? 0.45
      : expression === "concerned"
        ? 0.55
        : expression === "listening"
          ? 0.62
          : 0.72;

  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      aria-label={`Avatar — ${expression}`}
    >
      {showGlow ? (
        <motion.div
          aria-hidden
          className="absolute inset-0 rounded-full"
          animate={{ opacity: glowOpacity }}
          style={{
            background:
              "radial-gradient(circle at 50% 60%, rgba(52,214,180,0.55) 0%, rgba(52,214,180,0) 65%)",
            filter: "blur(18px)",
          }}
        />
      ) : null}

      <motion.div
        className="relative h-full w-full"
        animate={
          isEnergetic
            ? { y: [-2, -8, -2], rotate: [0, -3, 3, 0] }
            : expression === "thinking"
              ? { y: [0, -2, 0], rotate: [0, -1, 0] }
            : { y: [0, -4, 0], rotate: 0 }
        }
        transition={{
          duration: isEnergetic ? 0.9 : expression === "thinking" ? 2.6 : 3.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <defs>
            <radialGradient id="bodyGrad" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#a6f5df" />
              <stop offset="55%" stopColor="#34d6b4" />
              <stop offset="100%" stopColor="#0f766e" />
            </radialGradient>
            <radialGradient id="faceGrad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#042f2e" />
              <stop offset="100%" stopColor="#021817" />
            </radialGradient>
            <linearGradient id="antennaGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#7fe7c6" />
              <stop offset="100%" stopColor="#16c5a7" />
            </linearGradient>
          </defs>

          {/* Antenna */}
          <line x1="110" y1="10" x2="110" y2="30" stroke="url(#antennaGrad)" strokeWidth="3" strokeLinecap="round" />
          <motion.circle
            cx="110" cy="9" r="5" fill="#7fe7c6"
            animate={{
              opacity:
                expression === "thinking"
                  ? [0.4, 1, 0.4]
                  : expression === "listening"
                    ? [0.7, 1, 0.7]
                    : 1,
              scale: isEnergetic ? [1, 1.4, 1] : expression === "curious" ? [1, 1.15, 1] : 1,
            }}
            transition={{ duration: expression === "thinking" ? 1.1 : 1.6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Head */}
          <rect x="38" y="30" width="144" height="130" rx="36" fill="url(#bodyGrad)" />
          <rect x="38" y="30" width="144" height="130" rx="36" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

          {/* Ears */}
          <rect x="20" y="76" width="18" height="36" rx="8" fill="#0f766e" />
          <rect x="182" y="76" width="18" height="36" rx="8" fill="#0f766e" />
          <circle cx="29" cy="94" r="4" fill="#7fe7c6" />
          <circle cx="191" cy="94" r="4" fill="#7fe7c6" />

          {/* Face panel */}
          <rect x="58" y="60" width="104" height="74" rx="22" fill="url(#faceGrad)" />
          <rect x="58" y="60" width="104" height="74" rx="22" fill="none" stroke="rgba(127,231,198,0.25)" strokeWidth="1.2" />

          <FaceLayer expression={expression} />

          {isEnergetic ? (
            <>
              <circle cx="76" cy="112" r="5" fill="#fb7185" opacity="0.7" />
              <circle cx="144" cy="112" r="5" fill="#fb7185" opacity="0.7" />
            </>
          ) : null}

          {/* Body */}
          <rect x="62" y="158" width="96" height="46" rx="22" fill="url(#bodyGrad)" />
          <rect x="62" y="158" width="96" height="46" rx="22" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <circle cx="110" cy="182" r="6" fill="#7fe7c6" />

          <HandLayer expression={expression} />
        </svg>
      </motion.div>
    </div>
  );
}

function HandLayer({ expression }: { expression: AvatarExpression }) {
  const isWaving = expression === "happy" || expression === "celebrating";
  const isCelebrating = expression === "celebrating";

  return (
    <>
      {/* Left arm — pivots from left shoulder; raises & waves only when celebrating */}
      <motion.g
        style={{ transformOrigin: "72px 168px" }}
        animate={isCelebrating ? { rotate: [22, -22, 22] } : { rotate: -100 }}
        transition={
          isCelebrating
            ? { duration: 0.48, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.55, ease: "easeOut" }
        }
      >
        {/* Arm — defined pointing upper-left; rotate -100° hangs it down-left at rest */}
        <path d="M 72 168 Q 54 151 42 130" stroke="#0f766e" strokeWidth="14" fill="none" strokeLinecap="round" />
        <circle cx="39" cy="124" r="9" fill="#0f766e" />
        <circle cx="39" cy="124" r="5" fill="#7fe7c6" />
      </motion.g>

      {/* Right arm — pivots from right shoulder; raises & waves on happy or celebrating */}
      <motion.g
        style={{ transformOrigin: "148px 168px" }}
        animate={isWaving ? { rotate: [-22, 22, -22] } : { rotate: 100 }}
        transition={
          isWaving
            ? { duration: 0.48, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.55, ease: "easeOut" }
        }
      >
        {/* Arm — defined pointing upper-right; rotate 100° hangs it down-right at rest */}
        <path d="M 148 168 Q 166 151 178 130" stroke="#0f766e" strokeWidth="14" fill="none" strokeLinecap="round" />
        <circle cx="181" cy="124" r="9" fill="#0f766e" />
        <circle cx="181" cy="124" r="5" fill="#7fe7c6" />
      </motion.g>
    </>
  );
}

function FaceLayer({ expression }: { expression: AvatarExpression }) {
  switch (expression) {
    case "curious":
      return (
        <>
          <circle cx="88" cy="96" r="7" fill="#7fe7c6" />
          <motion.circle
            cx="132"
            cy="96"
            r="7"
            fill="#7fe7c6"
            animate={{ cx: [132, 136, 132] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M83 86 Q89 81 97 86" stroke="#7fe7c6" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M128 86 Q136 80 143 86" stroke="#7fe7c6" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M94 120 Q110 114 126 120" stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "listening":
      return (
        <>
          <motion.circle cx="88" cy="96" r="10" fill="#7fe7c6"
            animate={{ r: [9, 11, 9] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle cx="132" cy="96" r="10" fill="#7fe7c6"
            animate={{ r: [9, 11, 9] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          />
          <path d="M92 118 Q110 128 128 118" stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "thinking":
      return (
        <>
          <rect x="80" y="92" width="18" height="6" rx="3" fill="#7fe7c6" />
          <circle cx="132" cy="96" r="8" fill="#7fe7c6" />
          <path d="M92 122 Q100 118 110 120" stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "encouraging":
      return (
        <>
          <circle cx="88" cy="96" r="8" fill="#7fe7c6" />
          <circle cx="132" cy="96" r="8" fill="#7fe7c6" />
          <motion.path
            d="M86 118 Q110 132 134 118"
            stroke="#7fe7c6"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
            animate={{
              d: [
                "M86 118 Q110 132 134 118",
                "M86 120 Q110 128 134 120",
                "M86 118 Q110 132 134 118",
              ],
            }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      );
    case "concerned":
      return (
        <>
          <path d="M80 90 Q88 86 96 90" stroke="#7fe7c6" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M124 90 Q132 86 140 90" stroke="#7fe7c6" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="88" cy="98" r="6.6" fill="#7fe7c6" />
          <circle cx="132" cy="98" r="6.6" fill="#7fe7c6" />
          <path d="M92 124 Q110 116 128 124" stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "explaining":
      return (
        <>
          <circle cx="88" cy="96" r="8" fill="#7fe7c6" />
          <circle cx="132" cy="96" r="8" fill="#7fe7c6" />
          <circle cx="90" cy="94" r="2.5" fill="#042f2e" />
          <circle cx="134" cy="94" r="2.5" fill="#042f2e" />
          <motion.path
            d="M90 118 Q110 126 130 118"
            stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round"
            animate={{ d: ["M90 118 Q110 126 130 118", "M90 120 Q110 122 130 120", "M90 118 Q110 126 130 118"] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      );
    case "celebrating":
      return (
        <>
          <path d="M80 96 Q88 84 96 96" stroke="#7fe7c6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M124 96 Q132 84 140 96" stroke="#7fe7c6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <motion.path
            d="M84 112 Q110 138 136 112"
            stroke="#7fe7c6"
            strokeWidth="3.6"
            fill="none"
            strokeLinecap="round"
            animate={{
              d: [
                "M84 112 Q110 138 136 112",
                "M84 116 Q110 132 136 116",
                "M84 112 Q110 138 136 112",
              ],
            }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      );
    case "happy":
      return (
        <>
          <path d="M80 96 Q88 86 96 96" stroke="#7fe7c6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M124 96 Q132 86 140 96" stroke="#7fe7c6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M84 112 Q110 136 136 112" stroke="#7fe7c6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <circle cx="88" cy="96" r="7" fill="#7fe7c6" />
          <circle cx="132" cy="96" r="7" fill="#7fe7c6" />
          <path d="M92 118 Q110 124 128 118" stroke="#7fe7c6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
  }
}
