/**
 * Value Based · Return to Work / Partial Capacity · Gradual Transition
 * Full slide script for the in-phone avatar conversation (linear path).
 */

export const VALUES_BASED_SCENARIO_TITLE =
  "Value Based · Return to Work / Partial Capacity · Gradual Transition";

export type ValuesBasedTurn = {
  /** Matches script labels: opening, AI-02 … AI-12 */
  id: string;
  /** Companion copy; paragraphs joined with blank lines in the UI */
  aiParagraphs: string[];
  /**
   * Optional 0–1 progress through the AI speaking clip at which the
   * companion text should be fully revealed. Use when the avatar keeps
   * speaking past the on-screen text (e.g. naming chip options aloud).
   * Defaults to 1 (text reveals across the whole clip).
   */
  textRevealAt?: number;
  /**
   * Optional canonical text that the user actually says in the recorded
   * audio reply. When set, this is what's revealed (word-by-word, in sync
   * with the audio) in the chat bubble — regardless of which chip was
   * tapped or whether the mic was used. Use this when one recording covers
   * multiple chip options (e.g. slide 5).
   */
  spokenReply?: string;
  /** User lines offered as chips (scripted path = typically one chip per turn) */
  userChoices: {
    id: string;
    text: string;
    /**
     * Optional 0–1 progress through the active AI speaking clip at which
     * this chip should appear. Omit (or set to 0) to show immediately.
     */
    revealAt?: number;
    /**
     * When set (e.g. slide 12 plan offer), this row renders as a card with
     * View / Download actions instead of a single pill.
     */
    planCardActions?: { viewId: string; downloadId: string };
  }[];
};

/**
 * Per-turn MP4s under `public/` (plays once when that companion block appears; not looped).
 * Keys must match `ValuesBasedTurn.id` (e.g. opening → AI-01.mp4).
 */
export const VALUES_BASED_SPEAKING_CLIPS: Partial<Record<ValuesBasedTurn["id"], string>> = {
  opening: "/assets/avatar/AI-01_1.mp4",
  "ai-02": "/assets/avatar/AI-02_1.mp4",
  "ai-03": "/assets/avatar/AI-03.mp4",
  "ai-04": "/assets/avatar/AI-04.mp4",
  "ai-05": "/assets/avatar/AI-05.mp4",
  "ai-06": "/assets/avatar/AI-06.mp4",
  "ai-07": "/assets/avatar/AI-07.mp4",
  "ai-08": "/assets/avatar/AI-08.mp4",
  "ai-09": "/assets/avatar/AI-09.mp4",
  "ai-10": "/assets/avatar/AI-10.mp4",
  "ai-11": "/assets/avatar/AI-11.mp4",
  "ai-12": "/assets/avatar/AI-12.mp4",
};

/**
 * Looped idle MP4s under `public/`. After any one-shot speaking clip ends, the UI switches to
 * these immediately (same as any other idle moment).
 */
/** Slide 1: plays once after Start, before AI-01_1 + companion copy. Same file as the “listening” idle for the first user reply. */
export const VALUES_BASED_OPENING_PRELUDE_CLIP = "/assets/avatar/idel_02_New.mp4";

export const AVATAR_IDLE_LOOP_CLIPS: readonly string[] = [
  "/assets/avatar/Idel_01_new.mp4",
  "/assets/avatar/idel_02_New.mp4",
  "/assets/avatar/idel_03_New.mp4",
  "/assets/avatar/idel_04_new.mp4",
];

/**
 * After a given beat’s speaking clip finishes, start the idle playlist at this file (must match an
 * entry in AVATAR_IDLE_LOOP_CLIPS). Other beats fall back to a random idle.
 */
export const VALUES_BASED_IDLE_AFTER_SPEAKING: Partial<Record<ValuesBasedTurn["id"], string>> = {
  opening: "/assets/avatar/idel_02_New.mp4",
};

/**
 * User line audio (MP3 under `public/`). Keys match `userChoices[].id` for the scripted chip.
 * When present, that clip plays when the user selects the chip, then the flow continues.
 */
export const VALUES_BASED_USER_AUDIO_CLIPS: Partial<Record<string, string>> = {
  "user-01": "/assets/avatar/user/User-01.mp3",
  "user-02": "/assets/avatar/user/User-02.mp3",
  "user-03": "/assets/avatar/user/User-03_1.mp3",
  "user-04": "/assets/avatar/user/User-04.mp3",
  // Slide 5 has four chip options that all share the same recorded user reply.
  // Mapping every chip id keeps mic + chip-click flows working consistently.
  "user-05-less-strain": "/assets/avatar/user/User-05.mp3",
  "user-05-predictable-hours": "/assets/avatar/user/User-05.mp3",
  "user-05-useful-connected": "/assets/avatar/user/User-05.mp3",
  "user-05-gradual-transition": "/assets/avatar/user/User-05.mp3",
  // Slide 6 has two chip options sharing the same recorded user reply.
  "user-06-stay-connected": "/assets/avatar/user/User-06.mp3",
  "user-06-different-way": "/assets/avatar/user/User-06.mp3",
  // Slide 7 has six chip options sharing the same recorded user reply.
  "user-07-education": "/assets/avatar/user/User-07.mp3",
  "user-07-care-coordination": "/assets/avatar/user/User-07.mp3",
  "user-07-leadership": "/assets/avatar/user/User-07.mp3",
  "user-07-it": "/assets/avatar/user/User-07.mp3",
  "user-07-legal": "/assets/avatar/user/User-07.mp3",
  "user-07-hr": "/assets/avatar/user/User-07.mp3",
  "user-08": "/assets/avatar/user/User-08.mp3",
  "user-09": "/assets/avatar/user/User-09.mp3",
  // Slide 10 has two chip options sharing the same recorded user reply.
  "user-10-explore-roles": "/assets/avatar/user/User-10.mp3",
  "user-10-paths-overview": "/assets/avatar/user/User-10.mp3",
  // Slide 11 has four chip options sharing the same recorded user reply.
  "user-11-care-coordination": "/assets/avatar/user/User-11.mp3",
  "user-11-patient-safety": "/assets/avatar/user/User-11.mp3",
  "user-11-health-informatics": "/assets/avatar/user/User-11.mp3",
  "user-11-admin-roles": "/assets/avatar/user/User-11.mp3",
};

export const VALUES_BASED_TURNS: ValuesBasedTurn[] = [
  {
    id: "opening",
    aiParagraphs: [
      "Hi there—glad you stopped by.",
      "I can help you explore options and see if this fits what you're looking for right now.",
      "What brought you here today?",
    ],
    userChoices: [
      {
        id: "user-01",
        text: "I'm an RN and trying to figure out what comes next. I don't think I can keep doing my current role.",
      },
    ],
  },
  {
    id: "ai-02",
    aiParagraphs: [
      "That's an important place to pause.",
      "What's been feeling hardest to sustain?",
    ],
    userChoices: [
      {
        id: "user-02",
        text: "It's very physical. Long shifts, standing all day.",
      },
    ],
  },
  {
    id: "ai-03",
    aiParagraphs: [
      "That can really wear on you over time.",
      "Is this something you've been dealing with for a while, or has something changed recently?",
    ],
    userChoices: [
      {
        id: "user-03",
        text: "I injured my back a few months ago. I'm back at work, but I can't push myself like I used to.",
      },
    ],
  },
  {
    id: "ai-04",
    aiParagraphs: [
      "I'm really sorry you've been dealing with that.",
      "Wanting to protect your health makes a lot of sense.",
      "Are you hoping to keep working—just in a more sustainable way?",
    ],
    userChoices: [
      {
        id: "user-04",
        text: "Yes. I still want to work, I just can't do long hours on my feet anymore.",
      },
    ],
  },
  {
    id: "ai-05",
    aiParagraphs: [
      "That helps clarify things.",
      "When you imagine a better setup, what feels most important right now?",
    ],
    /**
     * The avatar finishes saying this question early in AI-05 and keeps speaking
     * the four options aloud, so we fully reveal the text at ~25% of the clip
     * instead of stretching it across the whole video.
     */
    textRevealAt: 0.25,
    /** What the user actually says in User-05.mp3 — used for the chat bubble. */
    spokenReply: "All of that, especially easing into something new.",
    /**
     * Slide 5 reveal timing — `revealAt` is a 0–1 fraction of AI-05 audio playback.
     * Tune these so each chip appears as the avatar mentions it in the audio.
     */
    userChoices: [
      {
        id: "user-05-less-strain",
        text: "Less physical strain",
        revealAt: 0.3,
      },
      {
        id: "user-05-predictable-hours",
        text: "Predictable hours",
        revealAt: 0.5,
      },
      {
        id: "user-05-useful-connected",
        text: "Feeling useful and connected",
        revealAt: 0.7,
      },
      {
        id: "user-05-gradual-transition",
        text: "Easing into something new",
        revealAt: 0.9,
      },
    ],
  },
  {
    id: "ai-06",
    aiParagraphs: [
      "You're not alone in that. Many nurses transition gradually after an injury.",
      "The goal usually isn't to leave nursing—but to use your experience in a way your body can handle long term.",
      "At a high level, would you prefer to:",
    ],
    /**
     * The avatar finishes the on-screen question early in AI-06 and then keeps
     * speaking the two options aloud, so the typed text completes around the
     * 55% mark instead of stretching across the whole clip.
     */
    textRevealAt: 0.55,
    /** What the user actually says in User-06.mp3 — used for the chat bubble. */
    spokenReply: "I'd like to stay connected if possible.",
    userChoices: [
      {
        id: "user-06-stay-connected",
        text: "Stay connected to healthcare",
        revealAt: 0.6,
      },
      {
        id: "user-06-different-way",
        text: "Roles that use RN in a different way",
        revealAt: 0.85,
      },
    ],
  },
  {
    id: "ai-07",
    aiParagraphs: [
      "Staying connected can look a few different ways.",
      "Some nurses explore:",
    ],
    /**
     * The avatar finishes "Some nurses explore:" early in AI-07 and then keeps
     * speaking the six options aloud, so the typed text completes by ~30% of
     * the clip instead of stretching across the whole video.
     */
    textRevealAt: 0.3,
    /** What the user actually says in User-07.mp3 — used for the chat bubble. */
    spokenReply: "Education sounds interesting.",
    userChoices: [
      {
        id: "user-07-education",
        text: "Education",
        revealAt: 0.4,
      },
      {
        id: "user-07-care-coordination",
        text: "Care Coordination",
        revealAt: 0.5,
      },
      {
        id: "user-07-leadership",
        text: "Leadership",
        revealAt: 0.6,
      },
      {
        id: "user-07-it",
        text: "IT",
        revealAt: 0.7,
      },
      {
        id: "user-07-legal",
        text: "Legal",
        revealAt: 0.8,
      },
      {
        id: "user-07-hr",
        text: "HR",
        revealAt: 0.9,
      },
    ],
  },
  {
    id: "ai-08",
    aiParagraphs: [
      "That makes sense. A lot of nurses like the idea of mentoring or teaching without the physical demands.",
      "What about education feels appealing to you?",
    ],
    userChoices: [
      {
        id: "user-08",
        text: "I like the mentoring aspect, but honestly, going back to school feels overwhelming right now.",
      },
    ],
  },
  {
    id: "ai-09",
    aiParagraphs: [
      "That's completely understandable.",
      "Wanting to protect your energy—especially after an injury—isn't closing doors, it's being honest about what you can take on right now.",
      "Education can still be an option later, but it doesn't have to be the next step.",
      "If education isn't the right fit at this moment, there are other paths that stay meaningful and are often easier physically.",
      "Some nurses in your situation move into care coordination or case management roles.",
      "They're typically more desk based, focus on problem solving and patient support, and allow you to shift pace without leaving healthcare.",
    ],
    userChoices: [
      {
        id: "user-09",
        text: "That actually sounds more manageable.",
      },
    ],
  },
  {
    id: "ai-10",
    aiParagraphs: [
      "I'm glad that resonates. For many people, care coordination works well as a bridge—it provides stability now and leaves room to grow later.",
      "From here, I can:",
    ],
    /**
     * The avatar finishes the on-screen lead-in early in AI-10 and then keeps
     * speaking the two options aloud, so the typed text completes around the
     * 50% mark instead of stretching across the whole clip.
     */
    textRevealAt: 0.5,
    /** What the user actually says in User-10.mp3 — used for the chat bubble. */
    spokenReply:
      "I'd like to see the overview of paths nurses commonly take when transitioning gradually.",
    userChoices: [
      {
        id: "user-10-explore-roles",
        text: "Explore Roles that fits you",
        revealAt: 0.55,
      },
      {
        id: "user-10-paths-overview",
        text: "Paths Overview",
        revealAt: 0.85,
      },
    ],
  },
  {
    id: "ai-11",
    aiParagraphs: [
      "That's a great place to start.",
      "When nurses transition gradually—especially after an injury—they often choose paths that build on their experience without requiring a full career restart.",
      "Some common directions include:",
    ],
    /**
     * AI-11.mp4 is ~62.955s long. Each option's spoken-start timestamp from
     * the recording is converted to a 0–1 progress value (time ÷ duration):
     *   • textRevealAt 0.23  → typing finishes around 14.5s, just before
     *                          the first option starts at 15.2s.
     *   • 0.24 (≈15.20s) → "Care coordination or case management…"
     *   • 0.38 (≈24.00s) → "Quality improvement or patient safety roles…"
     *   • 0.48 (≈30.00s) → "Health informatics, where nurses take targeted…"
     *   • 0.60 (≈38.00s) → "Leadership or administrative support roles…"
     */
    textRevealAt: 0.23,
    /** What the user actually says in User-11.mp3 — used for the chat bubble. */
    spokenReply:
      "Can you put together an action plan of two to three years career path for Care coordination or case management. I want to see how it looks like",
    userChoices: [
      {
        id: "user-11-care-coordination",
        text: "Care coordination",
        revealAt: 0.24,
      },
      {
        id: "user-11-patient-safety",
        text: "Patient Safety",
        revealAt: 0.38,
      },
      {
        id: "user-11-health-informatics",
        text: "Health Informatics",
        revealAt: 0.48,
      },
      {
        id: "user-11-admin-roles",
        text: "Admin Roles",
        revealAt: 0.6,
      },
    ],
  },
  {
    id: "ai-12",
    aiParagraphs: [
      "I can put together a clear, step by step plan to help you reach that goal.",
      "It would cover everything from application through completion—including timeline, estimated costs, and practical tips tailored to your current life situation.",
      "If you'd like, I can also connect you with someone who can walk you through the first steps.",
      "Or, if you're ready, there's a simple way to get started below.",
    ],
    /**
     * AI-12.mp4 video track duration ≈ 23.467s (360448/15360). Button reveal times from audio:
     *   • ~5s  → plan card
     *   • ~16s → Connect
     *   • ~23s → Apply now
     */
    userChoices: [
      {
        id: "user-12-plan",
        text: "Personalized step by step plan",
        revealAt: 5 / (360448 / 15360),
        planCardActions: {
          viewId: "user-12-plan-view",
          downloadId: "user-12-plan-download",
        },
      },
      {
        id: "user-12-connect",
        text: "Connect with someone",
        revealAt: 16 / (360448 / 15360),
      },
      {
        id: "user-12-apply",
        text: "Apply now",
        revealAt: 23 / (360448 / 15360),
      },
    ],
  },
];
