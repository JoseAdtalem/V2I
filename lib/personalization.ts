"use client";

import { create } from "zustand";
import type { AvatarExpression, CompanionReply, Message, Personalization, Stage, Suggestion } from "./types";

interface ConversationState {
  messages: Message[];
  suggestions: Suggestion[];
  expression: AvatarExpression;
  stage: Stage;
  personalization: Personalization;
  inquiryRevealed: boolean;
  inquirySubmitted: boolean;

  pushMessage: (m: Omit<Message, "id" | "timestamp">) => void;
  setSuggestions: (suggestions: Suggestion[]) => void;
  setExpression: (e: AvatarExpression) => void;
  setStage: (s: Stage) => void;
  mergePersonalization: (p: Partial<Personalization>) => void;
  setInquiryRevealed: (v: boolean) => void;
  markSubmitted: (p: Partial<Personalization>) => void;
  applyReviewerSnapshot: (reply: CompanionReply) => void;
  reset: () => void;
}

const initial: Pick<
  ConversationState,
  | "messages"
  | "suggestions"
  | "expression"
  | "stage"
  | "personalization"
  | "inquiryRevealed"
  | "inquirySubmitted"
> = {
  messages: [],
  suggestions: [],
  expression: "neutral",
  stage: "greet",
  personalization: {},
  inquiryRevealed: false,
  inquirySubmitted: false,
};

export const useConversation = create<ConversationState>((set) => ({
  ...initial,
  pushMessage: (m) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...m,
          id: `${m.role}-${state.messages.length}-${Date.now()}`,
          timestamp: Date.now(),
        },
      ],
    })),
  setSuggestions: (suggestions) => set({ suggestions }),
  setExpression: (expression) => set({ expression }),
  setStage: (stage) => set({ stage }),
  mergePersonalization: (p) =>
    set((state) => ({ personalization: { ...state.personalization, ...p } })),
  setInquiryRevealed: (v) => set({ inquiryRevealed: v }),
  markSubmitted: (p) =>
    set((state) => ({
      personalization: { ...state.personalization, ...p },
      inquirySubmitted: true,
    })),
  applyReviewerSnapshot: (reply) => {
    const id = `companion-${Date.now()}`;
    set((state) => ({
      messages: [
        {
          id,
          role: "companion",
          text: reply.text,
          timestamp: Date.now(),
        },
      ],
      suggestions: reply.suggestions,
      expression: reply.expression,
      stage: reply.stage,
      inquiryRevealed: Boolean(reply.revealsInquiry),
      personalization: reply.updates
        ? { ...state.personalization, ...reply.updates }
        : state.personalization,
    }));
  },
  reset: () => set({ ...initial }),
}));
