"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { EngineState } from "@/lib/types";

interface OrbProps {
  state?: EngineState;
}

export function Orb({ state = "idle" }: OrbProps) {
  const isListening = state === "listening";
  const isSpeaking  = state === "speaking";
  const isThinking  = state === "thinking";
  const isActive    = isListening || isSpeaking;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "1 / 1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Outermost haze — wide, very soft ── */}
      <motion.div
        aria-hidden
        animate={{
          opacity: isSpeaking ? [0.5, 0.85, 0.5]
                 : isActive   ? [0.35, 0.65, 0.35]
                 :              [0.18, 0.3, 0.18],
          scale:   isSpeaking  ? [1, 1.22, 1]
                 : isListening ? [1, 1.15, 1]
                 :               [1, 1.05, 1],
        }}
        transition={{ duration: isSpeaking ? 0.8 : isActive ? 1.8 : 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "165%", height: "165%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,155,195,0.5) 0%, rgba(0,168,135,0.2) 38%, rgba(0,80,120,0.08) 62%, transparent 75%)",
          filter: "blur(36px)",
          pointerEvents: "none",
        }}
      />

      {/* ── Mid glow — tighter, brighter ── */}
      <motion.div
        aria-hidden
        animate={{
          opacity: isSpeaking ? [0.7, 1.0, 0.7]
                 : isActive   ? [0.5, 0.85, 0.5]
                 :              [0.28, 0.45, 0.28],
        }}
        transition={{ duration: isSpeaking ? 0.75 : isActive ? 1.4 : 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "110%", height: "110%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,180,220,0.55) 0%, rgba(0,140,175,0.28) 45%, transparent 70%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        }}
      />

      {/* ── Orbital ring system ── */}
      <OrbitalRings state={state} />

      {/* ── Slow idle pulse rings — only shown at rest ── */}
      {!isActive && <PulseRings />}

      {/* ── Horizontal sound-wave — visible only while AI talks ── */}
      {isSpeaking && <SpeakingWave />}

      {/* ══════════════════════════════════════
           SPHERE
         ══════════════════════════════════════ */}
      <motion.div
        animate={{
          scale: isListening ? [1, 1.07, 1]
               : isSpeaking  ? [1, 1.06, 0.96, 1.05, 1]
               : isThinking  ? 1.03
               : [1, 1.02, 1],
        }}
        transition={{
          duration: isListening ? 1.2 : isSpeaking ? 1.5 : isThinking ? 0.5 : 5.5,
          repeat: isThinking ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "relative",
          width: "58%", height: "58%",
          borderRadius: "50%",
          overflow: "hidden",
          /* Outer sphere glow */
          boxShadow:
            "0 0 30px rgba(0,155,200,0.6), " +
            "0 0 70px rgba(0,140,185,0.3), " +
            "0 0 120px rgba(0,120,160,0.15), " +
            "0 12px 40px rgba(0,0,0,0.55)",
        }}
      >
        {/* 1 — Deep dark base */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "radial-gradient(circle at 50% 55%, #01334e 0%, #011d2e 45%, #010c15 100%)",
          }}
        />

        {/* 2 — Aurora swirl A (slow clockwise) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: isThinking ? 5 : 14, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "conic-gradient(from 0deg at 42% 42%, " +
              "rgba(0,195,230,0.75) 0deg, " +
              "rgba(0,175,200,0.5) 55deg, " +
              "rgba(0,168,135,0.55) 110deg, " +
              "rgba(0,100,140,0.2) 170deg, " +
              "transparent 220deg, " +
              "transparent 300deg, " +
              "rgba(0,195,230,0.75) 360deg)",
            mixBlendMode: "screen",
          }}
        />

        {/* 3 — Aurora swirl B (counter-clockwise, offset) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: isThinking ? 4 : 20, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute", inset: "6%", borderRadius: "50%",
            background:
              "conic-gradient(from 140deg at 58% 58%, " +
              "rgba(0,220,190,0.55) 0deg, " +
              "rgba(0,180,210,0.35) 70deg, " +
              "transparent 140deg, " +
              "rgba(0,140,180,0.4) 210deg, " +
              "transparent 280deg, " +
              "rgba(0,220,190,0.55) 360deg)",
            mixBlendMode: "screen",
          }}
        />

        {/* 4 — Bright inner core */}
        <div
          style={{
            position: "absolute", inset: "20%", borderRadius: "50%",
            background:
              "radial-gradient(circle at 48% 48%, rgba(160,240,255,0.22) 0%, rgba(0,200,230,0.12) 45%, transparent 70%)",
            filter: "blur(4px)",
          }}
        />

        {/* 5 — Sharp primary specular (top-left light source) */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "radial-gradient(circle at 27% 21%, " +
              "rgba(255,255,255,0.88) 0%, " +
              "rgba(255,255,255,0.45) 12%, " +
              "rgba(255,255,255,0.08) 30%, " +
              "transparent 46%)",
          }}
        />

        {/* 6 — Secondary soft highlight (top-right) */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "radial-gradient(circle at 74% 24%, rgba(180,240,255,0.28) 0%, transparent 38%)",
          }}
        />

        {/* 7 — Bottom limb glow (teal-green) */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "radial-gradient(circle at 50% 88%, rgba(0,210,175,0.32) 0%, transparent 42%)",
          }}
        />

        {/* 8 — Atmospheric rim (brighter edge at bottom) */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(0,185,200,0.2) 0%, transparent 55%)",
          }}
        />

        {/* 9 — Edge vignette for depth */}
        <div
          style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            boxShadow: "inset 0 0 28px rgba(0,0,0,0.55), inset 0 0 65px rgba(0,0,0,0.28)",
          }}
        />

        {/* 10 — W logo — absolutely centered in sphere */}
        <motion.div
          animate={{
            filter: isActive
              ? [
                  "drop-shadow(0 0 8px rgba(255,255,255,0.65)) drop-shadow(0 0 18px rgba(0,210,240,0.5))",
                  "drop-shadow(0 0 14px rgba(255,255,255,0.9)) drop-shadow(0 0 30px rgba(0,210,240,0.7))",
                  "drop-shadow(0 0 8px rgba(255,255,255,0.65)) drop-shadow(0 0 18px rgba(0,210,240,0.5))",
                ]
              : "drop-shadow(0 0 8px rgba(255,255,255,0.55)) drop-shadow(0 0 16px rgba(0,200,230,0.4))",
          }}
          transition={{ duration: isActive ? 1.4 : undefined, repeat: isActive ? Infinity : undefined, ease: "easeInOut" }}
          style={{
            position: "absolute",
            /* Center in the sphere using inset + auto margins */
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "62%",        /* W takes 62% of sphere diameter */
            pointerEvents: "none",
          }}
        >
          <Image
            src="/assets/W.svg"
            alt="Walden"
            width={400}
            height={250}
            style={{ width: "100%", height: "auto", display: "block", opacity: 0.95 }}
            priority
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5-ring orbital system
   Each ring: SVG ellipse with gradient
   stroke, independent speed + direction.
───────────────────────────────────────── */
function OrbitalRings({ state }: { state: EngineState }) {
  const fast = state === "thinking";

  const rings = [
    // [rx, ry, gradId, dur(s), dir(+1/-1), sw, opacity]
    { rx: 87, ry: 14, g: "g1", dur: fast ?  4 : 16, dir:  1, sw: 1.8, op: 0.9 },
    { rx: 76, ry: 28, g: "g2", dur: fast ?  3 : 22, dir: -1, sw: 1.2, op: 0.8 },
    { rx: 95, ry:  8, g: "g3", dur: fast ?  6 : 32, dir:  1, sw: 1.0, op: 0.7 },
    { rx: 68, ry: 38, g: "g4", dur: fast ?  5 : 28, dir:  1, sw: 0.8, op: 0.6 },
    { rx: 82, ry: 20, g: "g5", dur: fast ?  7 : 40, dir: -1, sw: 0.7, op: 0.5 },
  ] as const;

  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      style={{ position: "absolute", width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#00d4ff" stopOpacity="0"   />
          <stop offset="25%"  stopColor="#00d4ff" stopOpacity="0.8" />
          <stop offset="55%"  stopColor="#00e8c8" stopOpacity="0.7" />
          <stop offset="80%"  stopColor="#00a887" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00a887" stopOpacity="0"   />
        </linearGradient>
        <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#0085a3" stopOpacity="0"   />
          <stop offset="35%"  stopColor="#00c8f0" stopOpacity="0.65"/>
          <stop offset="65%"  stopColor="#00d4ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0085a3" stopOpacity="0"   />
        </linearGradient>
        <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#fdb71a" stopOpacity="0"   />
          <stop offset="50%"  stopColor="#fdb71a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#fdb71a" stopOpacity="0"   />
        </linearGradient>
        <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#00a887" stopOpacity="0"   />
          <stop offset="40%"  stopColor="#00e8c8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00a887" stopOpacity="0"   />
        </linearGradient>
        <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#007fa8" stopOpacity="0"   />
          <stop offset="45%"  stopColor="#00b8e0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#007fa8" stopOpacity="0"   />
        </linearGradient>
      </defs>

      {rings.map((r, i) => (
        <motion.ellipse
          key={i}
          cx="100" cy="100"
          rx={r.rx} ry={r.ry}
          fill="none"
          stroke={`url(#${r.g})`}
          strokeWidth={r.sw}
          opacity={r.op}
          animate={{ rotate: r.dir * 360 }}
          transition={{ duration: r.dur, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "100px 100px" }}
        />
      ))}
    </svg>
  );
}

/* ─────────────────────────────────────────
   Slow idle pulse rings — 3 staggered,
   only visible when orb is at rest.
───────────────────────────────────────── */
function PulseRings() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          aria-hidden
          animate={{ scale: [1, 2.2], opacity: [0.28, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: i * 1.8, ease: "easeOut" }}
          style={{
            position: "absolute",
            width: "58%", height: "58%",
            borderRadius: "50%",
            border: "1px solid rgba(0,180,210,0.5)",
            pointerEvents: "none",
          }}
        />
      ))}
    </>
  );
}

/* ─────────────────────────────────────────
   Horizontal voice-wave — shown only while
   the AI is speaking.

   Four layered sine waves with:
   • Gaussian envelope (full amplitude at
     centre, tapering to flat at edges)
   • Individual speed, amplitude, colour
   • Animated with requestAnimationFrame
   • SVG mask fades the left/right edges
   • Extends well beyond the orb container
     so it fills the phone edge-to-edge
───────────────────────────────────────── */

const WAVE_DEFS = [
  // [amplitude, frequency, speed, color, strokeWidth]
  [24,  1.7,  1.3, "rgba(0,225,240,0.95)", 2.6 ],
  [15,  2.6,  2.1, "rgba(0,190,220,0.70)", 1.8 ],
  [32,  1.2,  0.85,"rgba(0,205,230,0.38)", 1.1 ],
  [10,  3.3,  2.6, "rgba(0,240,205,0.62)", 1.5 ],
] as const;

const VB_W   = 280;  // SVG viewBox width
const VB_H   = 100;  // SVG viewBox height
const PTS    = 120;  // path resolution

/** Gaussian envelope: amplitude peaks at centre, tapers to 0 at edges. */
function waveEnvelope(i: number): number {
  const nx = (i / PTS - 0.5) * 2.8;
  return Math.exp(-(nx * nx * 1.5));
}

function SpeakingWave() {
  const pathRefs = useRef<(SVGPathElement | null)[]>([null, null, null, null]);
  const rafRef   = useRef<number>(0);
  const t0       = useRef<number>(0);

  useEffect(() => {
    t0.current = performance.now();

    const cy = VB_H / 2;

    function buildD(amp: number, freq: number, speed: number, phase: number, t: number): string {
      let d = "";
      for (let i = 0; i <= PTS; i++) {
        const x   = (i / PTS) * VB_W;
        const env = waveEnvelope(i);
        const y   = cy + amp * env * Math.sin(2 * Math.PI * freq * (i / PTS) + phase + t * speed);
        d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`;
      }
      return d;
    }

    const phases = [0, Math.PI * 0.55, Math.PI * 1.1, Math.PI * 1.7];

    function frame() {
      const t = (performance.now() - t0.current) / 1000;
      WAVE_DEFS.forEach(([amp, freq, speed, , ], idx) => {
        const el = pathRefs.current[idx];
        if (el) el.setAttribute("d", buildD(amp, freq, speed, phases[idx], t));
      });
      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="none"
      style={{
        position:  "absolute",
        width:     "290%",
        height:    "42%",
        left:      "-95%",
        top:       "50%",
        transform: "translateY(-50%)",
        overflow:  "visible",
        pointerEvents: "none",
        filter:
          "drop-shadow(0 0 6px rgba(0,210,240,0.9)) " +
          "drop-shadow(0 0 18px rgba(0,175,220,0.55))",
      }}
    >
      <defs>
        {/* Horizontal mask: fade in from left 14%, fade out from right 86% */}
        <linearGradient id="wv-fade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="black" />
          <stop offset="13%"  stopColor="white" />
          <stop offset="87%"  stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <mask id="wv-mask">
          <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#wv-fade)" />
        </mask>
      </defs>

      <g mask="url(#wv-mask)">
        {WAVE_DEFS.map(([, , , color, sw], idx) => (
          <path
            key={idx}
            ref={el => { pathRefs.current[idx] = el; }}
            fill="none"
            stroke={color}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    </svg>
  );
}
