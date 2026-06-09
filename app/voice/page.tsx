"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import type { AudioPhase } from "@/lib/useStepAudio";
import { ChevronLeft, Settings } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PhoneFrame } from "@/components/voice/PhoneFrame";
import { Orb } from "@/components/voice/Orb";
import { VoiceSoundWaveBar } from "@/components/voice/VoiceSoundWaveBar";
import { VoiceTranscript } from "@/components/voice/VoiceTranscript";
import { VoiceReviewerChrome } from "@/components/voice/VoiceReviewerChrome";
import { getVoiceReviewerJourney, VOICE_REVIEWER_JOURNEYS } from "@/lib/voiceReviewerJourneys";
import { CONVERSATION } from "@/lib/conversations";
import { useStepAudio } from "@/lib/useStepAudio";
import type { EngineState, Message, Suggestion } from "@/lib/types";

const DEFAULT_JOURNEY_ID = VOICE_REVIEWER_JOURNEYS[0]?.id ?? "goal-driven";

function VoicePocPageContent() {
  const searchParams = useSearchParams();
  const journeyFromQuery = searchParams.get("journey");
  const initialJourneyId =
    VOICE_REVIEWER_JOURNEYS.some((j) => j.id === journeyFromQuery)
      ? (journeyFromQuery as string)
      : DEFAULT_JOURNEY_ID;

  const [journeyId, setJourneyId] = useState(initialJourneyId);
  const [stepIndex, setStepIndex] = useState(0);
  const [micActive, setMicActive] = useState(false);
  // Show persona intro overlay before each journey starts.
  const [introVisible, setIntroVisible] = useState(true);
  const journey = useMemo(() => getVoiceReviewerJourney(journeyId), [journeyId]);

  // Sequenced audio: student reply first, then Wally's response.
  // Held at undefined while intro is showing so audio doesn't auto-play early.
  const currentStep = journey.steps[stepIndex];
  const { phase: audioPhase, phaseProgress, stop: stopAudio } = useStepAudio(
    introVisible ? undefined : currentStep?.userAudioUrl,
    introVisible ? undefined : currentStep?.audioUrl,
    introVisible ? undefined : currentStep?.audioUrl2,
    introVisible ? undefined : currentStep?.audioUrl3,
  );

  // Orb reflects audio phase: user speaking → listening, AI speaking → speaking, else idle/mic
  const orbState: EngineState =
    audioPhase === "user"    ? "listening" :
    audioPhase === "ai"      ? "speaking"  :
    micActive                ? "listening" : "idle";

  // Mic button + wave bars light up while student audio plays (simulates live mic pickup)
  const waveActive = audioPhase === "user" || micActive;

  const handleJourneyChange = useCallback((id: string) => {
    stopAudio();
    setJourneyId(id);
    setStepIndex(0);
    setIntroVisible(true);
  }, [stopAudio]);

  const handleStart = useCallback(() => setIntroVisible(false), []);
  const handleStepPrev  = useCallback(() => { stopAudio(); setStepIndex((i) => Math.max(0, i - 1)); }, [stopAudio]);
  const handleStepNext  = useCallback(() => { stopAudio(); setStepIndex((i) => Math.min(journey.steps.length - 1, i + 1)); }, [journey.steps.length, stopAudio]);
  const handleMicClick  = useCallback(() => setMicActive((v) => !v), []);

  // ── Messages ────────────────────────────────────────────────────────────
  // Base: all steps before the current one, fully revealed
  const baseMessages = useMemo<Message[]>(() => {
    const msgs: Message[] = [];
    for (let i = 0; i < stepIndex; i++) {
      const step = journey.steps[i];
      if (!step) break;
      if (step.userMessage)
        msgs.push({ id: `user-${i}`, role: "user",      text: step.userMessage, timestamp: i * 2000 });
      const node = CONVERSATION[step.conversationNodeId];
      if (node)
        msgs.push({ id: `ai-${i}`,   role: "companion", text: node.text,        timestamp: i * 2000 + 800 });
    }
    return msgs;
  }, [journey, stepIndex]);

  // Word arrays for the current step (for progressive reveal)
  const userWords = useMemo(
    () => (currentStep?.userMessage ?? "").split(/\s+/).filter(Boolean),
    [currentStep],
  );
  const aiWords = useMemo(() => {
    const node = currentStep ? CONVERSATION[currentStep.conversationNodeId] : null;
    return (node?.text ?? "").split(/\s+/).filter(Boolean);
  }, [currentStep]);

  // Dynamic current-step messages driven by audioPhase + phaseProgress
  const currentStepMessages = useMemo<Message[]>(() => {
    const msgs: Message[] = [];
    const t = stepIndex * 2000;

    if (audioPhase === "user") {
      // Reveal user words one-by-one; AI reply not shown yet
      const count = Math.max(1, Math.ceil(phaseProgress * userWords.length));
      const partial = userWords.slice(0, count).join(" ");
      if (partial) msgs.push({ id: `user-${stepIndex}`, role: "user", text: partial, timestamp: t });
    } else if (audioPhase === "ai") {
      // Full user text, then reveal AI words one-by-one
      if (currentStep?.userMessage)
        msgs.push({ id: `user-${stepIndex}`, role: "user", text: currentStep.userMessage, timestamp: t });
      // If the step has a textRevealEnd, compress the reveal into that range so
      // words finish appearing before clip 3 begins (leaving space for button animations).
      const textEnd = currentStep?.textRevealEnd ?? 1;
      const scaledProgress = textEnd < 1 ? Math.min(1, phaseProgress / textEnd) : phaseProgress;
      const count = Math.max(1, Math.ceil(scaledProgress * aiWords.length));
      const partial = aiWords.slice(0, count).join(" ");
      if (partial) msgs.push({ id: `ai-${stepIndex}`, role: "companion", text: partial, timestamp: t + 800 });
    } else {
      // Idle: show complete messages for this step
      if (currentStep?.userMessage)
        msgs.push({ id: `user-${stepIndex}`, role: "user", text: currentStep.userMessage, timestamp: t });
      const node = currentStep ? CONVERSATION[currentStep.conversationNodeId] : null;
      if (node)
        msgs.push({ id: `ai-${stepIndex}`, role: "companion", text: node.text, timestamp: t + 800 });
    }
    return msgs;
  }, [audioPhase, phaseProgress, stepIndex, currentStep, userWords, aiWords]);

  const messages = useMemo(
    () => [...baseMessages, ...currentStepMessages],
    [baseMessages, currentStepMessages],
  );

  // Chips for the current step's node
  const currentSuggestions = useMemo<Suggestion[]>(() => {
    const step = journey.steps[stepIndex];
    if (!step) return [];
    return CONVERSATION[step.conversationNodeId]?.suggestions ?? [];
  }, [journey, stepIndex]);

  // Compute which suggestions are currently visible based on per-card or single threshold.
  const visibleSuggestions = useMemo(() => {
    const perCard = currentStep?.suggestionsRevealProgresses;
    if (perCard && perCard.length > 0) {
      // Each card has its own progress threshold
      return currentSuggestions.filter((_, i) => {
        const t = perCard[i] ?? perCard[perCard.length - 1];
        return audioPhase === "idle" || (audioPhase === "ai" && phaseProgress >= t);
      });
    }
    // Fall back to single threshold (default: 1 = idle only)
    const t = currentStep?.suggestionsRevealProgress ?? 1;
    const show = audioPhase === "idle" || (audioPhase === "ai" && phaseProgress >= t);
    return show ? currentSuggestions : [];
  }, [currentSuggestions, currentStep, audioPhase, phaseProgress]);

  // Tapping a chip advances to the next step (demo mode)
  const handleChipPick = useCallback(() => {
    setStepIndex((i) => Math.min(journey.steps.length - 1, i + 1));
  }, [journey.steps.length]);

  return (
    <main
      style={{
        height: "100dvh",
        maxHeight: "100dvh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(ellipse at top, rgba(0,133,163,0.35), transparent 60%), " +
          "radial-gradient(ellipse at bottom, rgba(0,168,135,0.2), transparent 55%), " +
          "linear-gradient(180deg, #041a21 0%, #062630 100%)",
        color: "#f3f4f6",
      }}
    >
      {/* Reviewer bar — outside phone */}
      <VoiceReviewerChrome
        journey={journey}
        journeyId={journeyId}
        onJourneyIdChange={handleJourneyChange}
        stepIndex={stepIndex}
        onStepPrev={handleStepPrev}
        onStepNext={handleStepNext}
      />

      {/* Stage */}
      <div
        style={{
          position: "relative",
          flex: 1, minHeight: 0, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px",
        }}
      >
        <div style={{ height: "100%", aspectRatio: "393 / 852", maxWidth: "50%" }}>
          <PhoneFrame>
            <PhoneScreen
              orbState={orbState}
              micActive={micActive}
              waveActive={waveActive}
              onMicClick={handleMicClick}
              messages={messages}
              suggestions={visibleSuggestions}
              onChipPick={handleChipPick}
              audioPhase={audioPhase}
            />
          </PhoneFrame>
        </div>

        {/* Full-stage persona intro — clearly reviewer context, not inside the phone */}
        {introVisible && <PersonaIntro journeyId={journeyId} onStart={handleStart} />}
      </div>
    </main>
  );
}

export default function VoicePocPage() {
  return (
    <Suspense fallback={null}>
      <VoicePocPageContent />
    </Suspense>
  );
}

/* ─────────────────────────────────────────────────────────
   In-phone screen
───────────────────────────────────────────────────────── */
function PhoneScreen({
  orbState,
  micActive,
  waveActive,
  onMicClick,
  messages,
  suggestions,
  onChipPick,
  audioPhase,
}: {
  orbState: EngineState;
  micActive: boolean;
  waveActive: boolean;
  onMicClick: () => void;
  messages: Message[];
  suggestions: Suggestion[];
  onChipPick: (s: Suggestion) => void;
  audioPhase: AudioPhase;
}) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at top, rgba(0,133,163,0.32), transparent 55%), " +
          "radial-gradient(ellipse at bottom, rgba(0,168,135,0.18), transparent 50%), " +
          "linear-gradient(180deg, #041a21 0%, #062630 100%)",
      }}
    >
      <BackgroundStars />

      {/* Dynamic Island spacer */}
      <div style={{ flexShrink: 0, height: "6.5%" }} />

      {/* ── 1. HEADER ── */}
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "4px 36px 4px",
          zIndex: 2,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: 48, height: 48, borderRadius: "50%",
            background: "linear-gradient(135deg, #0085a3 0%, #00a887 100%)",
            border: "1px solid rgba(0,200,210,0.35)", color: "#fff",
            textDecoration: "none",
            boxShadow: "0 0 14px rgba(0,160,200,0.45), 0 4px 12px rgba(0,0,0,0.35)",
          }}
          aria-label="Back"
        >
          <ChevronLeft style={{ width: 22, height: 22 }} />
        </Link>
        <button
          type="button"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: 48, height: 48, borderRadius: "50%",
            background: "linear-gradient(135deg, #0085a3 0%, #00a887 100%)",
            border: "1px solid rgba(0,200,210,0.35)", color: "#fff",
            cursor: "pointer",
            boxShadow: "0 0 14px rgba(0,160,200,0.45), 0 4px 12px rgba(0,0,0,0.35)",
          }}
          aria-label="Settings"
        >
          <Settings style={{ width: 22, height: 22 }} />
        </button>
      </div>

      {/* ── 2. ORB ── */}
      <div
        style={{
          flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "4px 18% 8px",
          zIndex: 1,
        }}
      >
        <Orb state={orbState} />
      </div>

      {/* ── 3. CHAT AREA + vertical suggestion chips ── */}
      <div
        style={{
          flex: 1, minHeight: 0,
          margin: "0 10px",
          borderRadius: "20px",
          border: "1px solid rgba(0,168,200,0.15)",
          background:
            "linear-gradient(180deg, rgba(0,20,32,0.6) 0%, rgba(0,30,44,0.55) 100%)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          overflow: "hidden",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          boxShadow: "inset 0 1px 0 rgba(0,200,220,0.08), 0 4px 20px rgba(0,0,0,0.25)",
        }}
      >
        <VoiceTranscript
          messages={messages}
          thinking={false}
          suggestions={suggestions}
          onSuggestionPick={onChipPick}
        />
      </div>

      {/* ── 5. BOTTOM — sound wave + mic ── */}
      <div style={{ flexShrink: 0, padding: "6px 14px 52px", zIndex: 2 }}>
        <VoiceSoundWaveBar active={waveActive} onMicClick={onMicClick} micActive={waveActive} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Full-stage persona intro — reviewer briefing shown BEFORE
   the journey experience begins. Covers the entire canvas
   so it's clearly context/instructions, not the phone UI.
───────────────────────────────────────────────────────── */
function PersonaIntro({ journeyId, onStart }: { journeyId: string; onStart?: () => void }) {
  const isValues = journeyId === "values-based";
  const title = isValues ? "Value‑Based Persona" : "Goal‑Driven Persona";

  const whoTheyAre = isValues
    ? "A prospective student who makes decisions based on how a career fits into their life—not just job titles or pay. They're often navigating personal transitions and want work that aligns with their values, well‑being, and long‑term quality of life."
    : "A prospective student focused on career advancement, leadership, or higher earning potential. They are motivated by progress, outcomes, and clear next steps—and want practical information quickly.";

  const caresAbout = isValues
    ? [
        "Work–life balance and flexibility",
        "Emotional and physical sustainability",
        "Meaningful work and personal fulfillment",
        "Feeling confident and supported in their decision",
      ]
    : [
        "Career growth and leadership opportunities",
        "Compensation and return on investment",
        "Timelines, requirements, and costs",
        "Efficiency and clarity",
      ];

  const howTheyDecide = isValues
    ? "They need time and reassurance. They respond best to conversations that help them clarify what matters, reflect on their priorities, and understand how different paths support the life they want to build."
    : "They want direct answers. They respond best to structured conversations that outline options, expectations, and realistic paths forward so they can make confident, timely decisions.";

  return (
    <div
      style={{
        position: "absolute", inset: 0, zIndex: 20,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(3, 14, 22, 0.45)",
        backdropFilter: "blur(3px)",
        WebkitBackdropFilter: "blur(3px)",
        padding: "32px 24px",
      }}
    >
      {/* Card */}
      <div
        style={{
          width: "100%", maxWidth: 1024,
          display: "flex", flexDirection: "column", gap: 0,
          background: "linear-gradient(160deg, rgba(0,24,36,0.98) 0%, rgba(2,32,46,0.98) 100%)",
          border: "1px solid rgba(0,190,210,0.22)",
          borderRadius: "24px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,200,220,0.06) inset",
          overflow: "hidden",
        }}
      >
        {/* Top accent bar */}
        <div style={{
          height: 4,
          background: "linear-gradient(90deg, #0085a3, #00c9a3, #fdb71a)",
          flexShrink: 0,
        }} />

        <div style={{ padding: "32px 40px 0", display: "flex", flexDirection: "column", gap: 8 }}>
          {/* Badge + eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{
              padding: "4px 13px", borderRadius: "999px",
              background: "rgba(0,133,163,0.18)",
              border: "1px solid rgba(0,200,210,0.32)",
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#00c9a3",
            }}>
              Voice Orb Reviewer Briefing
            </span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.04em" }}>
              {isValues ? "Values-Based Journey" : "Goal-Driven Journey"} · Persona Overview
            </span>
          </div>

          {/* Headline */}
          <h2 style={{
            margin: "0 0 20px",
            fontSize: 30, fontWeight: 800, color: "#fff",
            lineHeight: 1.15, letterSpacing: "-0.02em",
          }}>
            {title}
          </h2>
        </div>

        {/* Body — 3-column grid on wide screens, stack on narrow */}
        <div style={{
          padding: "0 40px 32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "20px 28px",
        }}>
          <Section label="Who they are">
            {whoTheyAre}
          </Section>

          <Section label="What they care about most">
            <BulletList items={caresAbout} />
          </Section>

          <Section label="How they decide">
            {howTheyDecide}
          </Section>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(0,190,210,0.12)", marginBottom: 0 }} />

        {/* Footer — START button */}
        <div style={{
          padding: "24px 40px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
        }}>
          <p style={{
            margin: 0, fontSize: 13, lineHeight: 1.55,
            color: "rgba(255,255,255,0.42)",
            maxWidth: 340,
          }}>
            The experience will play through a scripted conversation. Click <strong style={{ color: "rgba(255,255,255,0.65)" }}>Start</strong> when you&apos;re ready to begin.
          </p>

          <button
            type="button"
            onClick={onStart}
            style={{
              flexShrink: 0,
              padding: "14px 40px",
              borderRadius: "14px", border: "none",
              background: "linear-gradient(135deg, #0085a3 0%, #00a887 100%)",
              color: "#fff", fontSize: 16, fontWeight: 700, letterSpacing: "0.08em",
              textTransform: "uppercase", cursor: "pointer",
              boxShadow: "0 0 28px rgba(0,160,200,0.5), 0 4px 18px rgba(0,0,0,0.4)",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            ▶ &nbsp;Start
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{
        fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: "#00c9a3",
      }}>
        {label}
      </span>
      <div style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.72)" }}>
        {children}
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.72)" }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function BackgroundStars() {
  return (
    <div
      aria-hidden
      style={{
        pointerEvents: "none", position: "absolute", inset: 0, opacity: 0.5,
        backgroundImage:
          "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6), transparent 60%), " +
          "radial-gradient(1px 1px at 70% 40%, rgba(255,255,255,0.5), transparent 60%), " +
          "radial-gradient(1.5px 1.5px at 40% 70%, rgba(255,255,255,0.35), transparent 60%), " +
          "radial-gradient(1px 1px at 85% 80%, rgba(255,255,255,0.4), transparent 60%), " +
          "radial-gradient(1px 1px at 10% 80%, rgba(255,255,255,0.3), transparent 60%)",
      }}
    />
  );
}
