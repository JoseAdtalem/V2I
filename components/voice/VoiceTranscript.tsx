"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Message, Suggestion } from "@/lib/types";
import { VoiceSuggestionChips } from "@/components/voice/SuggestionChips";

interface VoiceTranscriptProps {
  messages: Message[];
  thinking: boolean;
  suggestions?: Suggestion[];
  onSuggestionPick?: (s: Suggestion) => void;
}

export function VoiceTranscript({
  messages,
  thinking,
  suggestions = [],
  onSuggestionPick,
}: VoiceTranscriptProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  // Track last message text length so we scroll as words are progressively revealed
  const lastMsgTextLen = messages.at(-1)?.text.length ?? 0;
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, lastMsgTextLen, thinking, suggestions.length]);

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        padding: "12px 12px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 0,
        scrollbarWidth: "none",
      }}
    >
      <AnimatePresence initial={false}>
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </AnimatePresence>

      {/* Suggestion chips / cards — inline in the thread so they scroll with messages */}
      {suggestions.length > 0 && (
        <div style={{ padding: "4px 0 8px" }}>
          <VoiceSuggestionChips
            suggestions={suggestions}
            disabled={false}
            onPick={onSuggestionPick ?? (() => {})}
            vertical
          />
        </div>
      )}

      {thinking && (
        <motion.div
          key="thinking"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{ display: "flex", justifyContent: "flex-start", marginBottom: 8 }}
        >
          <div
            style={{
              borderRadius: "18px 18px 18px 4px",
              background: "rgba(0,133,163,0.15)",
              border: "1px solid rgba(0,168,200,0.2)",
              padding: "10px 14px",
            }}
          >
            <ThinkingDots />
          </div>
        </motion.div>
      )}

      <div ref={endRef} />
    </div>
  );
}

function MessageBubble({ message: m }: { message: Message }) {
  const isAI = m.role === "companion";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isAI ? "flex-start" : "flex-end",
        marginBottom: 14,
      }}
    >
      {/* Sender label */}
      <span
        style={{
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          color: isAI ? "rgba(0,200,210,0.8)" : "rgba(255,255,255,0.45)",
          marginBottom: 4,
          paddingLeft: isAI ? 6 : 0,
          paddingRight: isAI ? 0 : 6,
        }}
      >
        {isAI ? "Wally" : "You"}
      </span>

      {/* Bubble */}
      <div
        style={{
          maxWidth: "88%",
          borderRadius: isAI ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
          padding: "13px 16px",
          fontSize: 20,
          lineHeight: 1.6,
          ...(isAI
            ? {
                background:
                  "linear-gradient(135deg, rgba(0,133,163,0.28) 0%, rgba(0,168,135,0.18) 100%)",
                border: "1px solid rgba(0,168,200,0.22)",
                color: "rgba(255,255,255,0.92)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
              }
            : {
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }),
        }}
      >
        <MessageText text={m.text} />
      </div>
    </motion.div>
  );
}

/** One line break per sentence — collapses multiple \n into a single <br /> */
function MessageText({ text }: { text: string }) {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

function ThinkingDots() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            display: "block",
            width: 5, height: 5,
            borderRadius: "50%",
            background: "rgba(0,200,220,0.8)",
          }}
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}
