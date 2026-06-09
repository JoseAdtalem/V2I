"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SuggestionChip } from "@/components/shared/SuggestionChip";
import { TypingIndicator } from "@/components/shared/TypingIndicator";
import { VoiceSoundWaveBar } from "@/components/voice/VoiceSoundWaveBar";
import type { Message, Suggestion } from "@/lib/types";

interface ChatViewProps {
  messages: Message[];
  suggestions: Suggestion[];
  thinking: boolean;
  disabled: boolean;
  audioSpeaking: boolean;
  micActive: boolean;
  onPick: (s: Suggestion) => void;
  onSendText: (text: string) => void;
  onMicClick: () => void;
}

export function ChatView({
  messages,
  suggestions,
  thinking,
  disabled,
  audioSpeaking,
  micActive,
  onPick,
  onSendText,
  onMicClick,
}: ChatViewProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const [draft, setDraft] = useState("");
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, thinking]);

  const submit = () => {
    const value = draft.trim();
    if (!value || disabled) return;
    onSendText(value);
    setDraft("");
  };

  return (
    <div className="glass flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-white/10 text-white"
                      : "bg-gradient-to-br from-genie-mint/25 to-genie-teal/20 text-white"
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {thinking ? (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white/5 px-3 py-2">
                <TypingIndicator tone="avatar" label="Staxk is thinking" />
              </div>
            </div>
          ) : null}
          <div ref={endRef} />
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20 p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout">
            {suggestions.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.22, delay: i * 0.04 }}
              >
                <SuggestionChip
                  tone="avatar"
                  size="sm"
                  label={s.label}
                  onClick={() => onPick(s)}
                  disabled={disabled}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <input
            className="flex-1 bg-transparent text-sm text-white/80 outline-none placeholder:text-white/40 disabled:opacity-60"
            placeholder="Type your question..."
            disabled={disabled}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                submit();
              }
            }}
          />
          <button
            type="button"
            disabled={disabled || !draft.trim()}
            className="rounded-full bg-white/10 p-2 text-white/80 disabled:text-white/40"
            aria-label="Send"
            onClick={submit}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3">
          <VoiceSoundWaveBar
            active={audioSpeaking || micActive}
            micActive={micActive}
            onMicClick={onMicClick}
          />
        </div>
      </div>
    </div>
  );
}
