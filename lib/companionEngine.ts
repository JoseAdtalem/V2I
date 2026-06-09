import type { CompanionReply, EngineState, Suggestion } from "./types";
import { CONVERSATION, START_NODE_ID } from "./conversations";

export interface CompanionEngine {
  getState(): EngineState;
  subscribe(listener: (state: EngineState) => void): () => void;
  bootstrap(): Promise<CompanionReply>;
  send(input: { text: string; suggestionId?: string }): Promise<CompanionReply>;
  reset(): void;
  jumpToNode(nodeId: string): CompanionReply | null;
}

const THINK_MS = 650;
const SPEAK_MS_PER_CHAR = 14;
const MIN_SPEAK_MS = 900;
const MAX_SPEAK_MS = 2600;

export class ScriptedCompanionEngine implements CompanionEngine {
  private state: EngineState = "idle";
  private listeners = new Set<(s: EngineState) => void>();
  private currentNodeId: string = START_NODE_ID;

  getState() {
    return this.state;
  }

  subscribe(listener: (s: EngineState) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setState(next: EngineState) {
    this.state = next;
    this.listeners.forEach((l) => l(next));
  }

  reset() {
    this.currentNodeId = START_NODE_ID;
    this.setState("idle");
  }

  async bootstrap(): Promise<CompanionReply> {
    const node = CONVERSATION[START_NODE_ID];
    this.currentNodeId = node.id;
    return {
      nodeId: node.id,
      text: node.text,
      suggestions: node.suggestions,
      expression: node.expression ?? "neutral",
      stage: node.stage,
      updates: node.updates,
      revealsInquiry: node.revealsInquiry,
    };
  }

  jumpToNode(nodeId: string): CompanionReply | null {
    const node = CONVERSATION[nodeId];
    if (!node) return null;
    this.currentNodeId = node.id;
    this.setState("idle");
    return {
      nodeId: node.id,
      text: node.text,
      suggestions: node.suggestions,
      expression: node.expression ?? "neutral",
      stage: node.stage,
      updates: node.updates,
      revealsInquiry: node.revealsInquiry,
    };
  }

  async send({
    text,
    suggestionId,
  }: {
    text: string;
    suggestionId?: string;
  }): Promise<CompanionReply> {
    const currentNode = CONVERSATION[this.currentNodeId];
    const normalizedText = text.trim().toLowerCase();
    const chosen: Suggestion | undefined =
      currentNode?.suggestions.find((s) => s.id === suggestionId) ??
      currentNode?.suggestions.find((s) => s.label.toLowerCase() === normalizedText) ??
      currentNode?.suggestions.find((s) => normalizedText && s.label.toLowerCase().includes(normalizedText));
    const nextId = chosen?.nextNodeId ?? START_NODE_ID;
    const nextNode = CONVERSATION[nextId] ?? CONVERSATION[START_NODE_ID];

    this.setState("listening");
    await wait(260);
    this.setState("thinking");
    await wait(THINK_MS);
    this.setState("speaking");
    const speakMs = clamp(
      nextNode.text.length * SPEAK_MS_PER_CHAR,
      MIN_SPEAK_MS,
      MAX_SPEAK_MS,
    );
    await wait(speakMs);
    this.setState("idle");

    this.currentNodeId = nextNode.id;

    return {
      nodeId: nextNode.id,
      text: nextNode.text,
      suggestions: nextNode.suggestions,
      expression: nextNode.expression ?? "neutral",
      stage: nextNode.stage,
      updates: nextNode.updates,
      revealsInquiry: nextNode.revealsInquiry,
    };
  }
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

let instance: ScriptedCompanionEngine | null = null;
export function getCompanionEngine(): ScriptedCompanionEngine {
  if (!instance) instance = new ScriptedCompanionEngine();
  return instance;
}
