"use client";

import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

/**
 * iPhone 16 Pro Max mockup shell — Natural Titanium finish.
 *
 * Key technique: `border-radius: X% / Y%` (horizontal / vertical) keeps
 * the corners visually square on a tall non-square element.
 * Reference proportions: 393 × 852 pt body, ~55 pt outer corner radius.
 *   Outer H: 55/393 ≈ 14%    Outer V: 55/852 ≈ 6.5%
 *   Screen H: 44/373 ≈ 11.8% Screen V: 44/830 ≈ 5.3%
 */
export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>

      {/* ── Titanium outer shell ── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "14% / 6.5%",
          background:
            "linear-gradient(160deg, " +
            "#d0d0d4 0%, " +
            "#b0b0b5 8%, " +
            "#8e8e93 22%, " +
            "#6c6c71 40%, " +
            "#4e4e53 55%, " +
            "#6c6c71 70%, " +
            "#8e8e93 82%, " +
            "#b0b0b5 92%, " +
            "#d0d0d4 100%)",
          boxShadow:
            "0 35px 90px rgba(0,0,0,0.65), " +
            "0 0 0 0.5px rgba(255,255,255,0.14) inset, " +
            "0 1px 0 rgba(255,255,255,0.2) inset",
        }}
      />

      {/* Titanium surface sheen overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "14% / 6.5%",
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 35%, transparent 65%, rgba(255,255,255,0.05) 100%)",
        }}
      />

      {/* ── Left side buttons: Action (short), Volume Up, Volume Down ── */}
      <SideButton side="left" topPct={12.5} heightPct={4}  />
      <SideButton side="left" topPct={20}   heightPct={8}  />
      <SideButton side="left" topPct={30.5} heightPct={8}  />

      {/* ── Right side buttons: Power, Camera Control ── */}
      <SideButton side="right" topPct={22} heightPct={10} />
      <SideButton side="right" topPct={38} heightPct={12} />

      {/* ── Screen glass ──
          Inset: 3.5% left/right (thin front bezel), 1.2% top/bottom */}
      <div
        style={{
          position: "absolute",
          top: "1.2%",
          bottom: "1.2%",
          left: "3.5%",
          right: "3.5%",
          borderRadius: "11.8% / 5.3%",
          overflow: "hidden",
          background: "#000",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.7) inset",
        }}
      >
        {/* Dynamic Island — 29% wide, ~3.8% tall */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "1.6%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            width: "29%",
            height: "3.8%",
            minHeight: "16px",
            borderRadius: "999px",
            background: "#000",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset",
          }}
        />

        {/* Screen content */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {children}
        </div>

        {/* Home indicator */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "1.4%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            width: "28%",
            height: "4px",
            borderRadius: "999px",
            background: "rgba(255,255,255,0.28)",
          }}
        />
      </div>

      {/* Top-edge glare line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "18%",
          right: "18%",
          height: "1px",
          borderRadius: "999px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.4) 35%, rgba(255,255,255,0.4) 65%, transparent)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

function SideButton({
  side,
  topPct,
  heightPct,
}: {
  side: "left" | "right";
  topPct: number;
  heightPct: number;
}) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        top: `${topPct}%`,
        height: `${heightPct}%`,
        width: "3px",
        ...(isLeft ? { left: "-2px" } : { right: "-2px" }),
        borderRadius: isLeft ? "3px 0 0 3px" : "0 3px 3px 0",
        background:
          "linear-gradient(180deg, #c0c0c5 0%, #8e8e93 35%, #6c6c71 65%, #9e9ea3 100%)",
        boxShadow: isLeft
          ? "-1px 0 3px rgba(0,0,0,0.5)"
          : "1px 0 3px rgba(0,0,0,0.5)",
      }}
    />
  );
}
