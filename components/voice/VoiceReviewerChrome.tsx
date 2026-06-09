"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { VoiceReviewerJourney } from "@/lib/voiceReviewerJourneys";
import { VOICE_REVIEWER_JOURNEYS } from "@/lib/voiceReviewerJourneys";

interface VoiceReviewerChromeProps {
  journey: VoiceReviewerJourney;
  journeyId: string;
  onJourneyIdChange: (id: string) => void;
  stepIndex: number;
  onStepPrev: () => void;
  onStepNext: () => void;
}

export function VoiceReviewerChrome({
  journey,
  journeyId,
  onJourneyIdChange,
  stepIndex,
  onStepPrev,
  onStepNext,
}: VoiceReviewerChromeProps) {
  const step = journey.steps[stepIndex];
  const max = journey.steps.length - 1;

  return (
    <div
      style={{
        position: "relative",
        zIndex: 20,
        flexShrink: 0,
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(4, 22, 28, 0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        color: "#f3f4f6",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      {/* ── Top row: navigation + controls ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 16px",
          maxWidth: "100%",
        }}
      >
        {/* Left cluster: Back + badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.05)",
              color: "rgba(255,255,255,0.85)",
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 12,
              fontWeight: 500,
              transition: "background 0.15s",
            }}
          >
            <ChevronLeft style={{ width: 14, height: 14 }} aria-hidden />
            Back
          </Link>

        </div>

        {/* Center: title */}
        <p
          style={{
            flex: 1,
            minWidth: 0,
            textAlign: "center",
            fontSize: 13,
            fontWeight: 600,
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "0.01em",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          Wally AI · Voice ORB Concept
        </p>

      </div>

      {/* ── Bottom row: controls + step context side-by-side ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(0,0,0,0.18)",
          padding: "6px 16px 8px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* Journey selector */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <select
            aria-label="Select journey"
            value={journeyId}
            onChange={(e) => onJourneyIdChange(e.target.value)}
            style={{
              appearance: "none",
              WebkitAppearance: "none",
              cursor: "pointer",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              padding: "5px 26px 5px 10px",
              fontSize: 12,
              fontWeight: 500,
              outline: "none",
            }}
          >
            {VOICE_REVIEWER_JOURNEYS.map((j) => (
              <option key={j.id} value={j.id} style={{ background: "#0d2028", color: "#fff" }}>
                {j.label}
              </option>
            ))}
          </select>
          <ChevronRight
            aria-hidden
            style={{
              position: "absolute", right: 7, top: "50%",
              transform: "translateY(-50%) rotate(90deg)",
              width: 12, height: 12,
              color: "rgba(255,255,255,0.45)", pointerEvents: "none",
            }}
          />
        </div>

        {/* Step stepper */}
        <div
          style={{
            display: "flex", alignItems: "center", gap: 2, flexShrink: 0,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(0,0,0,0.25)",
            borderRadius: 8, padding: "2px",
          }}
        >
          <button
            type="button"
            disabled={stepIndex <= 0}
            onClick={onStepPrev}
            aria-label="Previous step"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              border: 0, background: "transparent",
              color: stepIndex <= 0 ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.85)",
              borderRadius: 6, width: 26, height: 26,
              cursor: stepIndex <= 0 ? "not-allowed" : "pointer",
            }}
          >
            <ChevronLeft style={{ width: 14, height: 14 }} />
          </button>
          <span
            style={{
              minWidth: 40, textAlign: "center", fontSize: 11,
              fontVariantNumeric: "tabular-nums",
              color: "rgba(255,255,255,0.55)", userSelect: "none",
            }}
          >
            {stepIndex + 1} / {max + 1}
          </span>
          <button
            type="button"
            disabled={stepIndex >= max}
            onClick={onStepNext}
            aria-label="Next step"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              border: 0, background: "transparent",
              color: stepIndex >= max ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.85)",
              borderRadius: 6, width: 26, height: 26,
              cursor: stepIndex >= max ? "not-allowed" : "pointer",
            }}
          >
            <ChevronRight style={{ width: 14, height: 14 }} />
          </button>
        </div>

        {/* Divider */}
        <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.09)", flexShrink: 0 }} />

        {/* Step context text */}
        {step && (
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <span style={{
                fontSize: 12, fontWeight: 700, color: "#00c9a3",
                letterSpacing: "0.05em", textTransform: "uppercase", flexShrink: 0,
              }}>
                Step {stepIndex + 1}
              </span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.82)" }}>
                {step.title}
              </span>
              <span style={{ color: "rgba(255,255,255,0.22)", fontSize: 13 }}>·</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.42)", fontStyle: "italic" }}>
                {journey.description}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,0.5)" }}>
              {step.reviewerNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
