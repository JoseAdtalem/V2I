"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type AudioPhase = "idle" | "user" | "ai";

const PAUSE_MS = 650; // gap between AI clips

/**
 * Sequences audio for a step:
 *   1. userAudioUrl          → phase "user"
 *   2. aiAudioUrl            → phase "ai"  (part 1)
 *      650 ms pause
 *   3. aiAudioUrl2           → phase "ai"  (part 2, optional)
 *      650 ms pause
 *   4. aiAudioUrl3           → phase "ai"  (part 3, optional)
 *
 * phaseProgress 0–1 spans the whole AI portion, divided equally across
 * however many clips are present (with tiny gaps at the seams).
 *
 *  1 clip  →  0 ──────────────── 1
 *  2 clips →  0 ──── 0.48 | 0.50 ──── 1
 *  3 clips →  0 ── 0.30 | 0.34 ── 0.64 | 0.68 ── 1
 */
export function useStepAudio(
  userAudioUrl: string | undefined,
  aiAudioUrl:   string | undefined,
  aiAudioUrl2?: string,
  aiAudioUrl3?: string,
) {
  const currentAudio = useRef<HTMLAudioElement | null>(null);
  const pauseTimer   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase,         setPhase]         = useState<AudioPhase>("idle");
  const [phaseProgress, setPhaseProgress] = useState(0);

  const stop = useCallback(() => {
    if (pauseTimer.current) { clearTimeout(pauseTimer.current); pauseTimer.current = null; }
    if (currentAudio.current) {
      currentAudio.current.pause();
      currentAudio.current.src = "";
      currentAudio.current = null;
    }
    setPhase("idle");
    setPhaseProgress(0);
  }, []);

  useEffect(() => {
    stop();

    const hasUser = Boolean(userAudioUrl);
    const hasAI   = Boolean(aiAudioUrl);
    if (!hasUser && !hasAI) return;

    let cancelled = false;

    // Build the AI clip list and compute progress bands
    const aiClips = [aiAudioUrl, aiAudioUrl2, aiAudioUrl3].filter(Boolean) as string[];
    const n = aiClips.length;
    // bands: each clip gets a ~0.30 range with 0.04 gap between them
    // For n=1: [[0, 1]]
    // For n=2: [[0, 0.48], [0.50, 1]]
    // For n=3: [[0, 0.30], [0.34, 0.64], [0.68, 1]]
    const GAP = 0.04;
    const bandW = n === 1 ? 1 : (1 - GAP * (n - 1)) / n;
    const bands = aiClips.map((_, i) => ({
      min: i * (bandW + GAP),
      max: i === n - 1 ? 1 : i * (bandW + GAP) + bandW,
    }));

    const finish = () => { if (!cancelled) { setPhase("idle"); setPhaseProgress(1); } };

    function attachProgress(audio: HTMLAudioElement, bandMin: number, bandMax: number) {
      audio.addEventListener("timeupdate", () => {
        if (!cancelled && audio.duration > 0) {
          const p = audio.currentTime / audio.duration;
          setPhaseProgress(bandMin + p * (bandMax - bandMin));
        }
      });
    }

    function playClip(clipIndex: number) {
      if (cancelled || clipIndex >= aiClips.length) { finish(); return; }
      const url   = aiClips[clipIndex];
      const band  = bands[clipIndex];
      const audio = new Audio(url);
      currentAudio.current = audio;
      setPhaseProgress(band.min);
      attachProgress(audio, band.min, band.max);
      audio.addEventListener("ended", () => {
        if (cancelled) return;
        if (clipIndex < aiClips.length - 1) {
          setPhaseProgress(band.max + 0.01);
          pauseTimer.current = setTimeout(() => playClip(clipIndex + 1), PAUSE_MS);
        } else {
          finish();
        }
      });
      audio.addEventListener("error", () => {
        if (!cancelled) playClip(clipIndex + 1); // skip broken clip
      });
      audio.play().catch(() => { if (!cancelled) playClip(clipIndex + 1); });
    }

    function startAI() {
      if (aiClips.length === 0) { finish(); return; }
      setPhase("ai");
      setPhaseProgress(0);
      playClip(0);
    }

    if (userAudioUrl) {
      const audio = new Audio(userAudioUrl);
      currentAudio.current = audio;
      setPhase("user");
      setPhaseProgress(0);
      attachProgress(audio, 0, 1);
      audio.addEventListener("ended", () => { if (!cancelled) startAI(); });
      audio.addEventListener("error", () => { if (!cancelled) startAI(); });
      audio.play().catch(() => { if (!cancelled) startAI(); });
    } else {
      startAI();
    }

    return () => {
      cancelled = true;
      if (pauseTimer.current) { clearTimeout(pauseTimer.current); pauseTimer.current = null; }
      if (currentAudio.current) {
        currentAudio.current.pause();
        currentAudio.current.src = "";
        currentAudio.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userAudioUrl, aiAudioUrl, aiAudioUrl2, aiAudioUrl3]);

  return { phase, phaseProgress, stop };
}
