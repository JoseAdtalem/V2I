export type EngineState = "idle" | "listening" | "thinking" | "speaking";

export type AvatarExpression =
  | "neutral"
  | "listening"
  | "thinking"
  | "explaining"
  | "happy"
  | "curious"
  | "encouraging"
  | "concerned"
  | "celebrating";

export type Stage =
  | "greet"
  | "discover"
  | "qa"
  | "inquiry"
  | "submitted";

export interface Suggestion {
  id: string;
  label: string;
  nextNodeId: string;
  /** If set, renders as a rich image card instead of a plain button */
  imageUrl?: string;
  /** CTA button label shown at the bottom of the card (e.g. "Overview") */
  ctaLabel?: string;
}

export interface Message {
  id: string;
  role: "user" | "companion";
  text: string;
  timestamp: number;
}

export interface Personalization {
  name?: string;
  email?: string;
  interest?: string;
  level?: string;
  modality?: string;
}

export interface ConversationNode {
  id: string;
  stage: Stage;
  text: string;
  suggestions: Suggestion[];
  expression?: AvatarExpression;
  updates?: Partial<Personalization>;
  revealsInquiry?: boolean;
}

export interface CompanionReply {
  nodeId: string;
  text: string;
  suggestions: Suggestion[];
  expression: AvatarExpression;
  stage: Stage;
  updates?: Partial<Personalization>;
  revealsInquiry?: boolean;
}
