"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Keyboard,
  Mic,
  Square,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { PhoneFrame } from "@/components/voice/PhoneFrame";
import { ProjectHypothesisModal } from "@/components/shared/ProjectHypothesisModal";
import {
  AVATAR_IDLE_LOOP_CLIPS,
  VALUES_BASED_IDLE_AFTER_SPEAKING,
  VALUES_BASED_OPENING_PRELUDE_CLIP,
  VALUES_BASED_SPEAKING_CLIPS,
  VALUES_BASED_TURNS,
  VALUES_BASED_USER_AUDIO_CLIPS,
} from "@/lib/avatarValuesBasedScript";

/** Turn script line breaks into normal spaces so the bubble reads as one block. */
function collapseCompanionLineBreaks(text: string): string {
  return text.replace(/\s*\n+\s*/g, " ").replace(/ {2,}/g, " ").trim();
}

/** Reveal companion copy in sync with video progress (0–1), preserving paragraph breaks. */
function revealCompanionText(full: string, progress: number): string {
  if (progress >= 1) return full;
  if (progress <= 0) return "";
  const paras = full.split(/\n\n/).map((p) => p.split(/\s+/).filter(Boolean));
  const total = paras.reduce((n, w) => n + w.length, 0);
  if (total === 0) return "";
  let remaining = Math.max(1, Math.ceil(progress * total));
  const out: string[] = [];
  for (const words of paras) {
    if (remaining <= 0) break;
    const take = Math.min(words.length, remaining);
    out.push(words.slice(0, take).join(" "));
    remaining -= take;
  }
  return out.join("\n\n");
}

const JOURNEYS = [
  {
    id: "goal-driven",
    label: "Goal-Driven Journey",
    description: "Outcome-focused student seeking practical clarity and next steps.",
    modalTitle: "Goal-Driven Persona",
    whoTheyAre:
      "A prospective student focused on advancement, leadership, and career momentum. They value direct answers and want to know what moves them forward fastest.",
    caresAbout: [
      "Career growth and leadership opportunities",
      "Cost, time-to-complete, and ROI",
      "Clear admissions requirements",
      "Fast, structured decision support",
    ],
    howTheyDecide:
      "They compare options quickly and look for concrete proof points. Confidence comes from specifics: timelines, outcomes, and clear next actions.",
  },
  {
    id: "values-based",
    label: "Values-Based Journey",
    description: "Life-fit focused student balancing goals, wellbeing, and flexibility.",
    modalTitle: "Values-Based Persona",
    whoTheyAre:
      "A prospective student making choices through the lens of lifestyle, wellbeing, and alignment with personal priorities, not title alone.",
    caresAbout: [
      "Work-life balance and schedule flexibility",
      "Long-term sustainability and reduced burnout",
      "Supportive culture and confidence in fit",
      "A path that matches personal priorities",
    ],
    howTheyDecide:
      "They move when they feel reassured and understood. They need guidance that helps them reflect, compare fit, and reduce uncertainty.",
  },
] as const;

type ValuesStep = { current: number; total: number };

function isJourneyId(value: string | null): value is (typeof JOURNEYS)[number]["id"] {
  return Boolean(value && JOURNEYS.some((j) => j.id === value));
}

function AvatarPocPageContent() {
  const searchParams = useSearchParams();
  const [journeyId, setJourneyId] = useState<(typeof JOURNEYS)[number]["id"]>("values-based");
  const [hypothesisVisible, setHypothesisVisible] = useState(true);
  const [introVisible, setIntroVisible] = useState(false);
  const [valuesStep, setValuesStep] = useState<ValuesStep | null>(null);
  const [reviewJump, setReviewJump] = useState<{ index: number; nonce: number } | null>(null);
  const journey = useMemo(
    () => JOURNEYS.find((item) => item.id === journeyId) ?? JOURNEYS[0],
    [journeyId],
  );

  useLayoutEffect(() => {
    const q = searchParams.get("journey");
    if (isJourneyId(q)) {
      setJourneyId(q);
    }
  }, [searchParams]);

  const handleHypothesisContinue = () => {
    setHypothesisVisible(false);
    setIntroVisible(true);
  };

  const handleJourneyChange = (nextId: string) => {
    setJourneyId(nextId as (typeof JOURNEYS)[number]["id"]);
    setIntroVisible(true);
    setReviewJump(null);
  };

  const handleStepPrev = () => {
    if (journeyId !== "values-based" || !valuesStep) return;
    const nextIndex = Math.max(0, valuesStep.current - 2);
    setIntroVisible(false);
    setReviewJump({ index: nextIndex, nonce: Date.now() });
  };

  const handleStepNext = () => {
    if (journeyId !== "values-based" || !valuesStep) return;
    const nextIndex = Math.min(valuesStep.total - 1, valuesStep.current);
    setIntroVisible(false);
    setReviewJump({ index: nextIndex, nonce: Date.now() });
  };

  return (
    <main
      className="relative flex min-h-[100dvh] flex-col overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(0,133,163,0.35), transparent 60%), " +
          "radial-gradient(ellipse at bottom, rgba(0,168,135,0.2), transparent 55%), " +
          "linear-gradient(180deg, #041a21 0%, #062630 100%)",
      }}
    >
      <SoftPattern />

      <AvatarTopMenu
        journeyId={journeyId}
        journeyLabel={journey.label}
        journeyDescription={journey.description}
        onJourneyChange={handleJourneyChange}
        valuesStep={journeyId === "values-based" ? valuesStep : null}
        onStepPrev={handleStepPrev}
        onStepNext={handleStepNext}
      />

      {hypothesisVisible && (
        <ProjectHypothesisModal
          onContinue={handleHypothesisContinue}
          footerNote="Read this before exploring the avatar prototype. The next screen introduces the persona context for the journey you selected."
        />
      )}

      <section className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-5 py-5">
        <div className="h-full aspect-[393/852] w-full max-w-[430px]">
          <PhoneFrame>
            <AvatarPhoneScreen
              journeyId={journeyId}
              onValuesStep={setValuesStep}
              briefingOpen={introVisible || hypothesisVisible}
              reviewJump={reviewJump}
            />
          </PhoneFrame>
        </div>

        {!hypothesisVisible && introVisible && (
          <JourneyIntroModal journey={journey} onStart={() => setIntroVisible(false)} />
        )}
      </section>
    </main>
  );
}

export default function AvatarPocPage() {
  return (
    <Suspense fallback={null}>
      <AvatarPocPageContent />
    </Suspense>
  );
}

function AvatarTopMenu({
  journeyId,
  journeyLabel,
  journeyDescription,
  onJourneyChange,
  valuesStep,
  onStepPrev,
  onStepNext,
}: {
  journeyId: string;
  journeyLabel: string;
  journeyDescription: string;
  onJourneyChange: (id: string) => void;
  valuesStep: ValuesStep | null;
  onStepPrev: () => void;
  onStepNext: () => void;
}) {
  const canStep = journeyId === "values-based" && Boolean(valuesStep && valuesStep.total > 0);
  const canStepPrev = Boolean(canStep && valuesStep && valuesStep.current > 1);
  const canStepNext = Boolean(canStep && valuesStep && valuesStep.current < valuesStep.total);
  const handleStepPillClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canStep) return;
    const target = event.target as HTMLElement;
    if (target.closest("button")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const clickOnLeftHalf = event.clientX < rect.left + rect.width / 2;
    if (clickOnLeftHalf && canStepPrev) onStepPrev();
    if (!clickOnLeftHalf && canStepNext) onStepNext();
  };

  return (
    <div className="relative z-20 shrink-0 border-b border-white/10 bg-[#0a2128]/90 text-white backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white/85 hover:bg-white/15"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </Link>

        <p className="flex-1 truncate text-center text-xs font-semibold tracking-wide text-white/75 sm:text-sm">
          Wally AI · Avatar Concept
        </p>
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
          <div className="relative">
            <select
              aria-label="Select journey"
              value={journeyId}
              onChange={(event) => onJourneyChange(event.target.value)}
              className="appearance-none rounded-lg border border-white/20 bg-white/10 py-1.5 pl-2.5 pr-7 text-xs font-medium text-white outline-none transition focus:border-genie-mint/70 focus:ring-2 focus:ring-genie-mint/35"
            >
              {JOURNEYS.map((journey) => (
                <option key={journey.id} value={journey.id} className="bg-[#0d2028] text-white">
                  {journey.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/60" />
          </div>

          <div
            className="flex items-center rounded-lg border border-white/15 bg-black/25 p-0.5"
            role="group"
            aria-label="Reviewer step navigation"
            onClick={handleStepPillClick}
            title="Click left/right side to navigate steps"
          >
            <button
              type="button"
              disabled={!canStepPrev}
              onClick={onStepPrev}
              className="inline-flex h-6 w-7 items-center justify-center rounded text-white/30 transition enabled:text-white/80 enabled:hover:bg-white/10"
              aria-label="Previous step"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-10 px-1 text-center text-[11px] text-white/55">
              {valuesStep && valuesStep.total > 0
                ? `${Math.min(valuesStep.current, valuesStep.total)} / ${valuesStep.total}`
                : "—"}
            </span>
            <button
              type="button"
              disabled={!canStepNext}
              onClick={onStepNext}
              className="inline-flex h-6 w-7 items-center justify-center rounded text-white/30 transition enabled:text-white/80 enabled:hover:bg-white/10"
              aria-label="Next step"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="h-7 w-px bg-white/10" />

          <p className="truncate text-xs text-white/60">{journeyLabel}: {journeyDescription}</p>
        </div>
      </div>
    </div>
  );
}

function JourneyIntroModal({
  journey,
  onStart,
}: {
  journey: (typeof JOURNEYS)[number];
  onStart: () => void;
}) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#030e16]/55 px-6 py-10 backdrop-blur-[3px]">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-genie-mint/35 bg-[#06232d]/95 shadow-[0_30px_70px_rgba(0,0,0,0.5)]">
        <div className="h-1 w-full bg-gradient-to-r from-genie-teal via-genie-mint to-walden-secondaryGold" />

        <div className="space-y-6 px-6 pb-6 pt-7 sm:px-8 sm:pb-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-genie-mint/40 bg-genie-mint/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-genie-mint">
                Avatar Reviewer Briefing
              </span>
              <span className="text-xs text-white/45">{journey.label} · Persona Overview</span>
            </div>
            <h2 className="text-3xl font-extrabold leading-tight text-white">{journey.modalTitle}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <InfoSection title="Who they are">{journey.whoTheyAre}</InfoSection>
            <InfoSection title="What they care about most">
              <ul className="space-y-1.5 pl-4">
                {journey.caresAbout.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </InfoSection>
            <InfoSection title="How they decide">{journey.howTheyDecide}</InfoSection>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-genie-mint/20 pt-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-white/55">
              This avatar screen is ready for your rebuilt flow. Click start to close this briefing
              and continue with the selected journey context.
            </p>
            <button
              type="button"
              onClick={onStart}
              className="rounded-xl bg-gradient-to-r from-genie-teal to-genie-mint px-7 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#032726] shadow-[0_0_24px_rgba(0,201,163,0.45)] transition hover:brightness-110"
            >
              {journey.id === "goal-driven" ? "Continue" : "Start"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-genie-mint">{title}</h3>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  );
}

type ChatLine = {
  id: string;
  role: "user" | "companion";
  text: string;
  /** Script beat id for values-based companion lines (drives speaking MP4 lookup). */
  aiTurnId?: string;
};

/** Values-based slide 1 only: prelude → AI-01 + reveal → mic → User-01 + listening idle. */
type ValuesSlide1Phase = "briefing" | "prelude" | "ai" | "await_mic" | "done";

function AvatarPhoneScreen({
  journeyId,
  onValuesStep,
  briefingOpen,
  reviewJump,
}: {
  journeyId: (typeof JOURNEYS)[number]["id"];
  onValuesStep: (step: ValuesStep | null) => void;
  /** Persona modal open — delay speaking clips until the user taps Start. */
  briefingOpen: boolean;
  /** Reviewer chrome can jump directly to a script step. */
  reviewJump: { index: number; nonce: number } | null;
}) {
  const [isListening, setIsListening] = useState(false);
  /** True while a speaking MP4 plays, during scripted gap, or TTS; idle loop stays off. */
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingClipUrl, setSpeakingClipUrl] = useState<string | null>(null);
  /** 0–1 while a speaking MP4 plays; drives progressive text reveal for the active companion line. */
  const [speakingTextRevealProgress, setSpeakingTextRevealProgress] = useState(1);
  /** Scripted user MP3 (e.g. User-01) is playing. */
  const [userClipPlaying, setUserClipPlaying] = useState(false);
  /** Bumped when a speaking clip ends (or is skipped) so the idle `<video>` remounts and plays right away. */
  const [idleSession, setIdleSession] = useState(0);
  /** When several idle files exist, they play one after another; with one file it loops in-element. */
  const [idlePlaylistIndex, setIdlePlaylistIndex] = useState(0);
  const [turnIndex, setTurnIndex] = useState(0);
  const [messages, setMessages] = useState<ChatLine[]>([]);
  const [valuesSlide1Phase, setValuesSlide1Phase] = useState<ValuesSlide1Phase>("done");
  const [awaitingMicTurnIndex, setAwaitingMicTurnIndex] = useState<number | null>(null);

  const speakingClipMessageRef = useRef<string | null>(null);
  /** Script beat id for the speaking clip currently playing (for idle handoff). */
  const speakingClipTurnIdRef = useRef<string | null>(null);
  const speakingVideoRef = useRef<HTMLVideoElement>(null);
  const preludeVideoRef = useRef<HTMLVideoElement>(null);
  const listeningVideoRef = useRef<HTMLVideoElement>(null);
  /** Scroll container for the companion conversation; kept pinned to the bottom. */
  const conversationScrollRef = useRef<HTMLDivElement>(null);
  const userResponseAudioRef = useRef<HTMLAudioElement | null>(null);
  const preludeTimeoutRef = useRef<number | null>(null);

  const script = journeyId === "values-based" ? VALUES_BASED_TURNS : null;
  const activeTurn = script && turnIndex < script.length ? script[turnIndex] : null;
  const chipChoices = activeTurn?.userChoices ?? [];

  const latestCompanionLineId = useMemo(() => {
    const line = [...messages].reverse().find((m) => m.role === "companion" && m.aiTurnId);
    return line?.id ?? "";
  }, [messages]);

  const formatAiText = (paragraphs: string[]) =>
    paragraphs.filter((p) => p.trim().length > 0).join("\n\n");

  const idleClipCount = AVATAR_IDLE_LOOP_CLIPS.length;

  useEffect(() => {
    userResponseAudioRef.current?.pause();
    userResponseAudioRef.current = null;
    setUserClipPlaying(false);
    setAwaitingMicTurnIndex(null);

    speakingClipMessageRef.current = null;
    speakingClipTurnIdRef.current = null;
    setSpeakingClipUrl(null);

    if (journeyId !== "values-based") {
      setValuesSlide1Phase("done");
      setTurnIndex(0);
      setMessages([
        {
          id: "placeholder",
          role: "companion",
          text: "Goal-Driven avatar script is coming soon. Choose Values-Based Journey in the menu above to run the RN transition conversation.",
        },
      ]);
      return;
    }

    setValuesSlide1Phase("briefing");
    setIdlePlaylistIndex(
      idleClipCount > 0 ? Math.floor(Math.random() * idleClipCount) : 0,
    );

    setTurnIndex(0);
    setMessages([]);
  }, [journeyId]);

  useEffect(() => {
    if (journeyId !== "values-based") return;
    if (valuesSlide1Phase === "briefing" && !briefingOpen) {
      setValuesSlide1Phase("prelude");
    }
  }, [journeyId, briefingOpen, valuesSlide1Phase]);

  useEffect(() => {
    if (journeyId !== "values-based") {
      onValuesStep(null);
      return;
    }
    const total = VALUES_BASED_TURNS.length;
    onValuesStep({
      current: Math.min(turnIndex + 1, total),
      total,
    });
  }, [journeyId, turnIndex, onValuesStep]);

  // Keep the conversation scrolled to the bottom so the most recent text is always visible.
  useEffect(() => {
    const el = conversationScrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, speakingTextRevealProgress, turnIndex]);

  useEffect(() => {
    return () => {
      userResponseAudioRef.current?.pause();
      userResponseAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (journeyId !== "values-based" || !script || !reviewJump) return;

    const target = Math.max(0, Math.min(script.length - 1, reviewJump.index));
    const rebuilt: ChatLine[] = [];
    for (let i = 0; i <= target; i++) {
      if (i > 0) {
        const priorTurn = script[i - 1];
        const priorChoice = priorTurn?.userChoices[0];
        // Prefer the canonical spokenReply (matches the recorded audio) over
        // the chip label for prior-turn user lines when a turn defines one.
        const priorText = priorTurn?.spokenReply ?? priorChoice?.text;
        if (priorText) {
          rebuilt.push({
            id: `user-review-${i - 1}-${priorChoice?.id ?? "spoken"}`,
            role: "user",
            text: priorText,
          });
        }
      }
      const turn = script[i];
      if (turn) {
        rebuilt.push({
          id: `ai-review-${turn.id}`,
          role: "companion",
          text: formatAiText(turn.aiParagraphs),
          aiTurnId: turn.id,
        });
      }
    }

    userResponseAudioRef.current?.pause();
    userResponseAudioRef.current = null;
    speakingVideoRef.current?.pause();
    setUserClipPlaying(false);
    setSpeakingClipUrl(null);
    setIsListening(false);
    setIsSpeaking(false);
    setSpeakingTextRevealProgress(1);
    setValuesSlide1Phase("done");
    setAwaitingMicTurnIndex(null);
    setTurnIndex(target);
    setMessages(rebuilt);
    setIdleSession((s) => s + 1);
  }, [journeyId, reviewJump, script]);

  useEffect(() => {
    if (journeyId !== "values-based" || briefingOpen) return;

    const lastCompanion = [...messages]
      .reverse()
      .find((m) => m.role === "companion" && m.aiTurnId);

    if (!lastCompanion?.aiTurnId) {
      setSpeakingClipUrl(null);
      return;
    }

    const url = VALUES_BASED_SPEAKING_CLIPS[lastCompanion.aiTurnId];
    if (!url) {
      setSpeakingClipUrl(null);
      return;
    }

    if (speakingClipMessageRef.current === lastCompanion.id) return;
    speakingClipMessageRef.current = lastCompanion.id;
    speakingClipTurnIdRef.current = lastCompanion.aiTurnId;
    setSpeakingClipUrl(url);
    setIsSpeaking(true);
  }, [messages, journeyId, briefingOpen]);

  useEffect(() => {
    const el = speakingVideoRef.current;
    if (!speakingClipUrl || !el) return;
    el.muted = false;
    void el.play().catch(() => {
      el.muted = true;
      void el.play().catch(() => {});
    });
  }, [speakingClipUrl]);

  useEffect(() => {
    if (speakingClipUrl) setSpeakingTextRevealProgress(0);
    else setSpeakingTextRevealProgress(1);
  }, [speakingClipUrl]);

  // Generalized mic unlock: when any AI clip has fully revealed and the matching turn
  // has a user audio mapping, enable the mic so the reviewer can play the user reply.
  useEffect(() => {
    if (journeyId !== "values-based") return;
    if (userClipPlaying) return;
    if (!speakingClipUrl) return;
    if (turnIndex < 1) return;
    if (speakingTextRevealProgress < 1) return;
    if (!script) return;
    const beat = script[turnIndex];
    const choiceId = beat?.userChoices?.[0]?.id;
    if (!choiceId || !VALUES_BASED_USER_AUDIO_CLIPS[choiceId]) return;
    if (speakingClipTurnIdRef.current !== beat.id) return;
    setAwaitingMicTurnIndex(turnIndex);
  }, [
    journeyId,
    userClipPlaying,
    speakingClipUrl,
    turnIndex,
    speakingTextRevealProgress,
    script,
  ]);

  const handlePreludeEnded = () => {
    if (valuesSlide1Phase !== "prelude") return;
    setValuesSlide1Phase("ai");
    setMessages([
      {
        id: "values-open",
        role: "companion",
        text: formatAiText(VALUES_BASED_TURNS[0].aiParagraphs),
        aiTurnId: VALUES_BASED_TURNS[0].id,
      },
    ]);
  };

  useEffect(() => {
    if (journeyId !== "values-based" || valuesSlide1Phase !== "prelude") return;
    const id = requestAnimationFrame(() => {
      const el = preludeVideoRef.current;
      if (!el) return;
      el.currentTime = 0;
      el.muted = false;
      void el.play().catch(() => {
        el.muted = true;
        void el.play().catch(() => {});
      });
    });
    preludeTimeoutRef.current = window.setTimeout(() => {
      const el = preludeVideoRef.current;
      if (el) el.pause();
      handlePreludeEnded();
    }, 1500);
    return () => {
      cancelAnimationFrame(id);
      if (preludeTimeoutRef.current) {
        window.clearTimeout(preludeTimeoutRef.current);
        preludeTimeoutRef.current = null;
      }
    };
  }, [journeyId, valuesSlide1Phase]);

  useEffect(() => {
    return () => {
      if (preludeTimeoutRef.current) {
        window.clearTimeout(preludeTimeoutRef.current);
        preludeTimeoutRef.current = null;
      }
    };
  }, []);

  const queueNextCompanionBeat = (nextIdx: number) => {
    if (!script) return;
    if (nextIdx >= script.length) {
      setTurnIndex(nextIdx);
      return;
    }
    setIsSpeaking(true);
    window.setTimeout(() => {
      const aiLine: ChatLine = {
        id: `ai-${script[nextIdx].id}`,
        role: "companion",
        text: formatAiText(script[nextIdx].aiParagraphs),
        aiTurnId: script[nextIdx].id,
      };
      setMessages((m) => [...m, aiLine]);
      setTurnIndex(nextIdx);
      setIsSpeaking(false);
    }, 450);
  };

  const handleSpeakingTimeUpdate = () => {
    const el = speakingVideoRef.current;
    if (!el?.duration || !Number.isFinite(el.duration) || el.duration <= 0) return;
    setSpeakingTextRevealProgress(Math.min(1, el.currentTime / el.duration));
  };

  const handleSpeakingClipEnded = () => {
    const turnId = speakingClipTurnIdRef.current;

    setSpeakingClipUrl(null);
    setIsSpeaking(false);
    setSpeakingTextRevealProgress(1);

    const preferred =
      turnId && VALUES_BASED_IDLE_AFTER_SPEAKING[turnId as keyof typeof VALUES_BASED_IDLE_AFTER_SPEAKING];

    if (idleClipCount > 0) {
      if (preferred) {
        const idx = AVATAR_IDLE_LOOP_CLIPS.indexOf(preferred);
        setIdlePlaylistIndex(idx >= 0 ? idx : Math.floor(Math.random() * idleClipCount));
      } else {
        setIdlePlaylistIndex(Math.floor(Math.random() * idleClipCount));
      }
    }
    setIdleSession((s) => s + 1);

    if (journeyId === "values-based" && turnId === "opening") {
      setValuesSlide1Phase("await_mic");
    }
    if (journeyId === "values-based" && script && turnId) {
      const matchedIdx = script.findIndex((t) => t.id === turnId);
      if (matchedIdx >= 1) {
        const choiceId = script[matchedIdx].userChoices?.[0]?.id;
        if (choiceId && VALUES_BASED_USER_AUDIO_CLIPS[choiceId]) {
          setAwaitingMicTurnIndex(matchedIdx);
        }
      }
    }
  };

  const startUserReplyForTurn = (idx: number) => {
    if (!script || userClipPlaying) return;
    const beat = script[idx];
    const choice = beat?.userChoices?.[0];
    if (!choice) return;
    const userAudioSrc = VALUES_BASED_USER_AUDIO_CLIPS[choice.id];
    if (!userAudioSrc) {
      setAwaitingMicTurnIndex(null);
      return;
    }

    const displayedText = beat.spokenReply ?? choice.text;

    const userLineId = `user-${Date.now()}`;
    setMessages((m) => [...m, { id: userLineId, role: "user", text: "" }]);
    setUserClipPlaying(true);
    // When the user is speaking on a given slide, show the matching "listening" idle clip.
    // Slides 1–2 use idel_02_New; slides 3+ use idel_03_New.
    const listeningIdleSrc =
      idx <= 1 ? VALUES_BASED_OPENING_PRELUDE_CLIP : "/assets/avatar/idel_03_New.mp4";
    const idleIdx = AVATAR_IDLE_LOOP_CLIPS.indexOf(listeningIdleSrc);
    if (idleIdx >= 0) setIdlePlaylistIndex(idleIdx);

    const audio = new Audio(userAudioSrc);
    userResponseAudioRef.current = audio;
    const userWords = displayedText.split(/\s+/).filter(Boolean);

    audio.ontimeupdate = () => {
      if (!audio.duration || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const progress = Math.min(1, audio.currentTime / audio.duration);
      const wordCount = Math.max(1, Math.ceil(progress * userWords.length));
      const partial = userWords.slice(0, wordCount).join(" ");
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: partial } : line)),
      );
    };

    const finish = () => {
      userResponseAudioRef.current = null;
      setUserClipPlaying(false);
      setAwaitingMicTurnIndex(null);
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: displayedText } : line)),
      );
    };

    audio.onended = finish;
    audio.onerror = finish;
    void audio.play().catch(finish);
  };

  const startSlide1UserReply = () => {
    if (!script || userClipPlaying) return;
    const beat = VALUES_BASED_TURNS[0];
    const choice = beat.userChoices[0];
    const userAudioSrc = VALUES_BASED_USER_AUDIO_CLIPS[choice.id];
    if (!userAudioSrc) {
      queueNextCompanionBeat(1);
      setValuesSlide1Phase("done");
      return;
    }

    const userLineId = `user-${Date.now()}`;
    const userLine: ChatLine = {
      id: userLineId,
      role: "user",
      text: "",
    };
    setMessages((m) => [...m, userLine]);
    setUserClipPlaying(true);
    const idx = AVATAR_IDLE_LOOP_CLIPS.indexOf(VALUES_BASED_OPENING_PRELUDE_CLIP);
    if (idx >= 0) setIdlePlaylistIndex(idx);

    const audio = new Audio(userAudioSrc);
    userResponseAudioRef.current = audio;
    const userWords = choice.text.split(/\s+/).filter(Boolean);

    audio.ontimeupdate = () => {
      if (!audio.duration || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const progress = Math.min(1, audio.currentTime / audio.duration);
      const wordCount = Math.max(1, Math.ceil(progress * userWords.length));
      const partial = userWords.slice(0, wordCount).join(" ");
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: partial } : line)),
      );
    };
    audio.onended = () => {
      userResponseAudioRef.current = null;
      setUserClipPlaying(false);
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: choice.text } : line)),
      );
      setValuesSlide1Phase("done");
    };
    audio.onerror = () => {
      userResponseAudioRef.current = null;
      setUserClipPlaying(false);
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: choice.text } : line)),
      );
      setValuesSlide1Phase("done");
    };
    void audio.play().catch(() => {
      userResponseAudioRef.current = null;
      setUserClipPlaying(false);
      setMessages((m) =>
        m.map((line) => (line.id === userLineId ? { ...line, text: choice.text } : line)),
      );
      setValuesSlide1Phase("done");
    });
  };

  const handleChoice = (text: string, choiceId: string) => {
    if (!script) return;

    userResponseAudioRef.current?.pause();
    userResponseAudioRef.current = null;
    setUserClipPlaying(false);

    if (speakingClipUrl) setIdleSession((s) => s + 1);
    speakingVideoRef.current?.pause();
    setSpeakingClipUrl(null);
    setIsSpeaking(false);
    setSpeakingTextRevealProgress(1);

    // If this turn has a canonical spokenReply (e.g. slide 5 where one recording
    // covers all four chips), show that text instead of the chip's label.
    const beat = script[turnIndex];
    const displayedText = beat?.spokenReply ?? text;

    const userLine: ChatLine = {
      id: `user-${Date.now()}`,
      role: "user",
      text: displayedText,
    };

    const nextIdx = turnIndex + 1;
    const userAudioSrc = VALUES_BASED_USER_AUDIO_CLIPS[choiceId];

    if (nextIdx >= script.length) {
      setMessages((m) => [...m, userLine]);
      setTurnIndex(nextIdx);
      return;
    }

    if (userAudioSrc) {
      const userLineId = userLine.id;
      setMessages((m) => [...m, { ...userLine, text: "" }]);
      setUserClipPlaying(true);
      const audio = new Audio(userAudioSrc);
      userResponseAudioRef.current = audio;
      const userWords = displayedText.split(/\s+/).filter(Boolean);
      audio.ontimeupdate = () => {
        if (!audio.duration || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
        const progress = Math.min(1, audio.currentTime / audio.duration);
        const wordCount = Math.max(1, Math.ceil(progress * userWords.length));
        const partial = userWords.slice(0, wordCount).join(" ");
        setMessages((m) =>
          m.map((line) => (line.id === userLineId ? { ...line, text: partial } : line)),
        );
      };
      audio.onended = () => {
        userResponseAudioRef.current = null;
        setUserClipPlaying(false);
        setMessages((m) =>
          m.map((line) => (line.id === userLineId ? { ...line, text: displayedText } : line)),
        );
        queueNextCompanionBeat(nextIdx);
      };
      audio.onerror = () => {
        userResponseAudioRef.current = null;
        setUserClipPlaying(false);
        setMessages((m) =>
          m.map((line) => (line.id === userLineId ? { ...line, text: displayedText } : line)),
        );
        queueNextCompanionBeat(nextIdx);
      };
      void audio.play().catch(() => {
        userResponseAudioRef.current = null;
        setUserClipPlaying(false);
        setMessages((m) =>
          m.map((line) => (line.id === userLineId ? { ...line, text: displayedText } : line)),
        );
        queueNextCompanionBeat(nextIdx);
      });
      return;
    }

    setIsSpeaking(true);
    window.setTimeout(() => {
      const aiLine: ChatLine = {
        id: `ai-${script[nextIdx].id}`,
        role: "companion",
        text: formatAiText(script[nextIdx].aiParagraphs),
        aiTurnId: script[nextIdx].id,
      };
      setMessages((m) => [...m, userLine, aiLine]);
      setTurnIndex(nextIdx);
      setIsSpeaking(false);
    }, 450);
  };

  const forceIdle02ForEarlySlides =
    journeyId === "values-based" && (turnIndex === 0 || turnIndex === 1);
  const currentIdleSrc = forceIdle02ForEarlySlides
    ? VALUES_BASED_OPENING_PRELUDE_CLIP
    : idleClipCount > 0
      ? AVATAR_IDLE_LOOP_CLIPS[idlePlaylistIndex % idleClipCount]
      : null;

  const currentTurnHasUserAudio = Boolean(
    script &&
      turnIndex >= 1 &&
      script[turnIndex]?.userChoices?.[0]?.id &&
      VALUES_BASED_USER_AUDIO_CLIPS[script[turnIndex].userChoices[0].id],
  );

  const slide1ListeningIdle =
    userClipPlaying && journeyId === "values-based";

  const valuesSlide1MicDisabled =
    journeyId === "values-based" &&
    turnIndex === 0 &&
    (valuesSlide1Phase === "briefing" ||
      valuesSlide1Phase === "prelude" ||
      valuesSlide1Phase === "ai" ||
      (valuesSlide1Phase === "await_mic" && userClipPlaying));

  const micHighlightAwaiting =
    journeyId === "values-based" &&
    valuesSlide1Phase === "await_mic" &&
    !userClipPlaying &&
    !speakingClipUrl;
  const micHighlightGated =
    journeyId === "values-based" &&
    currentTurnHasUserAudio &&
    awaitingMicTurnIndex === turnIndex &&
    !userClipPlaying &&
    !speakingClipUrl;
  const valuesGatedMicDisabled =
    journeyId === "values-based" &&
    currentTurnHasUserAudio &&
    (awaitingMicTurnIndex !== turnIndex ||
      userClipPlaying ||
      Boolean(speakingClipUrl));
  const micPressedVisual = userClipPlaying || isListening;

  const isIdle =
    !isListening &&
    !isSpeaking &&
    !speakingClipUrl &&
    !userClipPlaying &&
    !(journeyId === "values-based" && valuesSlide1Phase === "prelude") &&
    !(journeyId === "values-based" && valuesSlide1Phase === "briefing");
  const showIdleVideo = Boolean(isIdle && currentIdleSrc);

  const idleVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = idleVideoRef.current;
    if (showIdleVideo || !el) return;
    el.pause();
  }, [showIdleVideo]);

  useEffect(() => {
    if (!showIdleVideo || !currentIdleSrc) return;
    const id = requestAnimationFrame(() => {
      const el = idleVideoRef.current;
      if (!el) return;
      el.muted = true;
      el.currentTime = 0;
      void el.play().catch(() => {});
    });
    return () => cancelAnimationFrame(id);
  }, [showIdleVideo, currentIdleSrc, idleSession, speakingClipUrl, idlePlaylistIndex]);

  useEffect(() => {
    if (!slide1ListeningIdle) return;
    const id = requestAnimationFrame(() => {
      const el = listeningVideoRef.current;
      if (!el) return;
      el.muted = true;
      el.currentTime = 0;
      void el.play().catch(() => {});
    });
    return () => cancelAnimationFrame(id);
  }, [slide1ListeningIdle]);

  const handleIdleClipEnded = () => {
    if (idleClipCount <= 1) return;
    setIdlePlaylistIndex((i) => (i + 1) % idleClipCount);
    setIdleSession((s) => s + 1);
  };

  const toggleMic = () => {
    if (
      journeyId === "values-based" &&
      valuesSlide1Phase === "await_mic" &&
      !userClipPlaying &&
      !speakingClipUrl
    ) {
      startSlide1UserReply();
      return;
    }
    if (
      journeyId === "values-based" &&
      currentTurnHasUserAudio &&
      awaitingMicTurnIndex === turnIndex &&
      !userClipPlaying &&
      !speakingClipUrl
    ) {
      startUserReplyForTurn(turnIndex);
      return;
    }
    setIsListening((v) => !v);
  };
  const cancelInput = () => setIsListening(false);

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(0,133,163,0.32), transparent 55%), " +
          "radial-gradient(ellipse at bottom, rgba(0,168,135,0.18), transparent 50%), " +
          "linear-gradient(180deg, #041a21 0%, #062630 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6), transparent 60%), " +
              "radial-gradient(1px 1px at 70% 40%, rgba(255,255,255,0.5), transparent 60%), " +
              "radial-gradient(1.5px 1.5px at 40% 70%, rgba(255,255,255,0.35), transparent 60%), " +
              "radial-gradient(1px 1px at 85% 80%, rgba(255,255,255,0.4), transparent 60%), " +
              "radial-gradient(1px 1px at 10% 80%, rgba(255,255,255,0.3), transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 flex h-full min-h-0 flex-col px-4 pb-8">
        {/* Dynamic Island spacer — aligns content below island */}
        <div className="shrink-0" style={{ height: "5%" }} />

        {/* 1 — Back · 2 — Settings */}
        <header className="flex shrink-0 items-center justify-between py-0">
          <Link
            href="/"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_0_12px_rgba(0,160,200,0.25)] transition hover:bg-white/15"
            aria-label="Back to previous screen"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_0_12px_rgba(0,160,200,0.25)] transition hover:bg-white/15"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" />
          </button>
        </header>

        {/* 3 — Circular avatar: speaking clip (one-shot) → idle loop → placeholder */}
        <div className="-mt-1 flex w-full shrink-0 justify-center sm:-mt-2">
          <div className="aspect-square w-[min(60%,12.25rem)] shrink-0 overflow-hidden rounded-full border border-genie-mint/25 bg-black/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            {speakingClipUrl ? (
              <video
                key={`${latestCompanionLineId}-${speakingClipUrl}`}
                ref={speakingVideoRef}
                className="h-full w-full object-cover"
                src={speakingClipUrl}
                autoPlay
                playsInline
                onTimeUpdate={handleSpeakingTimeUpdate}
                onEnded={handleSpeakingClipEnded}
              />
            ) : journeyId === "values-based" && valuesSlide1Phase === "prelude" ? (
              <video
                key="values-slide1-prelude"
                ref={preludeVideoRef}
                className="h-full w-full object-cover"
                src={VALUES_BASED_OPENING_PRELUDE_CLIP}
                playsInline
                onEnded={handlePreludeEnded}
              />
            ) : slide1ListeningIdle ? (
              <video
                key={`values-listening-${turnIndex}`}
                ref={listeningVideoRef}
                className="h-full w-full object-cover"
                src={
                  turnIndex <= 1
                    ? VALUES_BASED_OPENING_PRELUDE_CLIP
                    : "/assets/avatar/idel_03_New.mp4"
                }
                loop
                muted
                playsInline
              />
            ) : showIdleVideo ? (
              <video
                key={`idle-${idleSession}-${idlePlaylistIndex}`}
                ref={idleVideoRef}
                className="h-full w-full object-cover"
                src={currentIdleSrc ?? undefined}
                autoPlay
                loop={forceIdle02ForEarlySlides || idleClipCount <= 1}
                muted
                playsInline
                onEnded={
                  !forceIdle02ForEarlySlides && idleClipCount > 1 ? handleIdleClipEnded : undefined
                }
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-3 text-center">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-genie-mint/90">
                  Avatar
                </span>
                <span className="text-xs text-white/55">
                  {briefingOpen && journeyId === "values-based"
                    ? "Briefing open…"
                    : journeyId === "values-based" && valuesSlide1Phase === "prelude"
                      ? "Intro…"
                      : slide1ListeningIdle
                        ? "Listening…"
                        : userClipPlaying
                      ? "Your line…"
                      : isListening
                      ? "Listening…"
                      : isSpeaking
                        ? "Speaking…"
                        : currentIdleSrc
                          ? "Idle clip paused"
                          : journeyId === "values-based"
                            ? "Waiting for clip or idle MP4s"
                            : "Add idle loop path(s) in AVATAR_IDLE_LOOP_CLIPS"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 4 — Companion conversation text */}
        <div className="mt-3 min-h-0 flex-1 overflow-hidden">
          <div
            ref={conversationScrollRef}
            className="no-scrollbar h-full overflow-y-auto rounded-2xl border border-white/10 bg-black/25 px-3 py-3 backdrop-blur-sm"
            role="region"
            aria-label="Avatar conversation"
          >
            <div className="flex flex-col gap-3">
              {messages.length === 0 &&
              journeyId === "values-based" &&
              valuesSlide1Phase === "prelude" ? (
                <p className="text-sm text-white/50">Getting started…</p>
              ) : null}
              {messages.map((line) => {
                const companionPlain =
                  line.role === "companion" ? collapseCompanionLineBreaks(line.text) : line.text;
                const isLiveCompanionClip =
                  line.role === "companion" &&
                  Boolean(speakingClipUrl) &&
                  line.id === latestCompanionLineId;
                const turnForLine = line.aiTurnId
                  ? VALUES_BASED_TURNS.find((t) => t.id === line.aiTurnId)
                  : undefined;
                const textRevealAt = turnForLine?.textRevealAt ?? 1;
                const scaledRevealProgress =
                  textRevealAt > 0
                    ? Math.min(1, speakingTextRevealProgress / textRevealAt)
                    : 1;
                const shown =
                  line.role === "companion"
                    ? isLiveCompanionClip
                      ? revealCompanionText(companionPlain, scaledRevealProgress)
                      : companionPlain
                    : line.text;
                return (
                  <div
                    key={line.id}
                    className={
                      line.role === "companion"
                        ? "rounded-xl rounded-tl-sm border border-white/10 bg-black/20 px-3 py-2.5"
                        : "ml-4 rounded-xl rounded-tr-sm border border-genie-mint/25 bg-genie-mint/10 px-3 py-2.5"
                    }
                  >
                    <p
                      className={
                        line.role === "companion"
                          ? "text-left text-base leading-relaxed text-white/90 sm:text-[17px]"
                          : "whitespace-pre-wrap text-left text-sm leading-relaxed text-white/90"
                      }
                    >
                      {shown}
                      {isLiveCompanionClip && scaledRevealProgress < 1 ? (
                        <span className="ml-0.5 inline-block h-[1.1em] w-px animate-pulse bg-genie-mint/80 align-[-0.15em]" />
                      ) : null}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5 — User options / chips */}
        <div
          className={`mt-2 shrink-0 ${
            activeTurn?.id === "ai-12" ? "min-h-[11rem] max-h-[15rem] h-auto" : "h-[10rem]"
          }`}
        >
          <div
            className="no-scrollbar flex h-full flex-col content-start gap-2 overflow-y-auto"
            role="group"
            aria-label="Suggested responses"
          >
            {journeyId === "values-based" && turnIndex === 0 ? null : journeyId === "values-based" && currentTurnHasUserAudio && chipChoices.length <= 1 ? null : journeyId === "values-based" && chipChoices.length === 0 && turnIndex >= VALUES_BASED_TURNS.length ? (
              <p className="text-xs text-white/50">End of this script path.</p>
            ) : (
              chipChoices.map((choice) => {
                const aiClipPlaying = Boolean(speakingClipUrl);
                const gated =
                  aiClipPlaying &&
                  typeof choice.revealAt === "number" &&
                  speakingTextRevealProgress < choice.revealAt;
                if (gated) return null;

                const plan = choice.planCardActions;
                if (plan) {
                  const optsDisabled =
                    !script || isSpeaking || Boolean(speakingClipUrl) || userClipPlaying;
                  const openPlanPreview = () => {
                    const doc = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><title>Your plan</title>
<style>body{font-family:system-ui,sans-serif;background:#062630;color:#e8f4f1;padding:2rem;line-height:1.6;max-width:36rem;margin:0 auto}
h1{font-size:1.25rem;color:#00A887}</style></head><body>
<h1>Personalized step by step plan</h1>
<p>This is a preview placeholder for your tailored path—from application through completion, including timeline and practical tips matched to your situation.</p>
</body></html>`;
                    window.open(
                      `data:text/html;charset=utf-8,${encodeURIComponent(doc)}`,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  };
                  const downloadPlanSample = () => {
                    const blob = new Blob(
                      [
                        "Personalized step by step plan (demo)\n\n",
                        "— Application milestones\n",
                        "— Estimated timeline\n",
                        "— Cost considerations\n",
                        "— Tips for your current life situation\n",
                      ],
                      { type: "text/plain;charset=utf-8" },
                    );
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "personalized-step-by-step-plan.txt";
                    a.rel = "noopener";
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    URL.revokeObjectURL(url);
                  };
                  return (
                    <div
                      key={choice.id}
                      className="chip-fade-in flex w-full gap-3 rounded-2xl border border-genie-mint/45 bg-gradient-to-r from-[#0a3538] via-[#0c3f42] to-[#0d4a45] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <div className="h-12 w-12 shrink-0">
                        <img
                          src="/assets/avatar/personalized-plan-icon.png"
                          alt=""
                          width={48}
                          height={48}
                          className="h-12 w-12 object-contain"
                          draggable={false}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold leading-snug text-white">
                          {choice.text}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={optsDisabled}
                            className="rounded-full border border-genie-mint/70 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white/10 disabled:opacity-45"
                            onClick={() => {
                              openPlanPreview();
                              handleChoice("View my personalized step by step plan.", plan.viewId);
                            }}
                          >
                            View
                          </button>
                          <button
                            type="button"
                            disabled={optsDisabled}
                            className="rounded-full border border-genie-mint/70 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white/10 disabled:opacity-45"
                            onClick={() => {
                              downloadPlanSample();
                              handleChoice(
                                "Download my personalized step by step plan.",
                                plan.downloadId,
                              );
                            }}
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={!script || isSpeaking || Boolean(speakingClipUrl) || userClipPlaying}
                    className="chip-fade-in max-w-full self-start rounded-full border border-genie-mint/35 bg-genie-mint/10 px-4 py-2.5 text-left text-sm font-semibold leading-snug text-white transition-colors hover:bg-genie-mint/20 disabled:opacity-45"
                    onClick={() => handleChoice(choice.text, choice.id)}
                  >
                    {choice.text}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* 6 — Type · 7 — Voice · 8 — Cancel input */}
        <div className="mt-4 flex shrink-0 items-end justify-between gap-3 px-1">
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/15"
            aria-label="Type your message"
          >
            <Keyboard className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={toggleMic}
            disabled={valuesSlide1MicDisabled || valuesGatedMicDisabled}
            className={`flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border bg-gradient-to-br text-[#032726] shadow-[0_0_20px_rgba(0,201,163,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 ${
              micPressedVisual
                ? "scale-[0.94] border-[#f7bd2f]/80 ring-2 ring-[#f7bd2f]/75 ring-offset-2 ring-offset-[#062630] from-[#fdb71a] to-[#f97316] text-white shadow-[0_0_0_3px_rgba(253,183,26,0.35),0_0_22px_rgba(253,183,26,0.55)]"
                : micHighlightAwaiting || micHighlightGated
                  ? "border-genie-mint/80 ring-2 ring-genie-mint ring-offset-2 ring-offset-[#062630] animate-pulse from-genie-teal/90 to-genie-mint/90"
                  : "border-genie-mint/40 from-genie-teal/80 to-genie-mint/70"
            }`}
            aria-pressed={micPressedVisual}
            aria-label={
              micHighlightAwaiting || micHighlightGated
                ? "Tap to answer the avatar"
                : micPressedVisual
                  ? "Stop listening"
                  : "Speak your message"
            }
          >
            {micPressedVisual ? <Square className="h-5 w-5" /> : <Mic className="h-6 w-6" />}
          </button>
          <button
            type="button"
            onClick={cancelInput}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/15"
            aria-label="Cancel input"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 9 — Mic instruction (below action buttons) */}
        {journeyId === "values-based" ? (
          <div className="mt-3 min-h-[1.5rem] shrink-0">
            <p className="w-full text-center text-base text-white/50">
              {turnIndex === 0
                ? valuesSlide1Phase === "await_mic" && !userClipPlaying
                  ? "Tap the microphone to answer."
                  : userClipPlaying
                    ? "Listening…"
                    : ""
                : currentTurnHasUserAudio
                  ? awaitingMicTurnIndex === turnIndex && !userClipPlaying
                    ? "Tap the microphone to answer."
                    : userClipPlaying
                      ? "Listening…"
                      : ""
                  : ""}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SoftPattern() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-30"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(127,231,198,0.25), transparent 50%), radial-gradient(circle at 80% 0%, rgba(52,214,180,0.18), transparent 45%)",
      }}
    />
  );
}
