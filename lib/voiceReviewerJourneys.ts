export interface VoiceReviewerStep {
  id: string;
  title: string;
  reviewerNote: string;
  conversationNodeId: string;
  /** What the user said to trigger this AI response (omit for the opening step). */
  userMessage?: string;
  /** Audio of the student's spoken reply (plays first, orb → listening). */
  userAudioUrl?: string;
  /** Audio of Wally's AI response — part 1 (plays after userAudio, orb → speaking). */
  audioUrl?: string;
  /** Optional second AI audio clip — plays after a short pause following audioUrl. */
  audioUrl2?: string;
  /** Optional third AI audio clip — plays after a short pause following audioUrl2. */
  audioUrl3?: string;
  /**
   * Single phaseProgress threshold — all suggestions appear at once.
   * Defaults to 1 (only after all audio finishes / phase === "idle").
   */
  suggestionsRevealProgress?: number;
  /**
   * Per-suggestion thresholds. suggestionsRevealProgresses[i] is the
   * phaseProgress value at which the i-th suggestion becomes visible.
   * Takes priority over suggestionsRevealProgress when present.
   * e.g. [0.34, 0.68] reveals card 0 with clip 2, card 1 with clip 3.
   */
  suggestionsRevealProgresses?: number[];
  /**
   * phaseProgress value at which the AI text should be fully revealed.
   * Defaults to 1 (text spreads across all audio).
   * Set to e.g. 0.64 to finish text reveal by the end of clip 2, leaving
   * clip 3 free for button animations without competing text motion.
   */
  textRevealEnd?: number;
}

export interface VoiceReviewerJourney {
  id: string;
  label: string;
  description: string;
  steps: VoiceReviewerStep[];
}

export const VOICE_REVIEWER_JOURNEYS: VoiceReviewerJourney[] = [
  {
    id: "goal-driven",
    label: "Goal-Driven",
    description: "Fast path: clear intent → logistics → inquiry.",
    steps: [
      {
        id: "gd-1",
        title: "Greeting",
        reviewerNote: "Opening beat: no form, no call — sets expectations and invites curiosity.",
        conversationNodeId: "vb-greet",
        audioUrl: "/assets/audio/vb-01.mp3",
      },
      {
        id: "gd-2",
        title: "Program focus",
        reviewerNote: "Student shares workload and motivation. Wally listens on this slide; no AI response/options yet.",
        conversationNodeId: "",
        userMessage: "I'm currently an RN working six days a week at XYZ Hospital. I'm looking to explore some career options.",
        userAudioUrl: "/assets/audio/gd-reply-01.mp3",
      },
      {
        id: "gd-3",
        title: "Modality",
        reviewerNote: "Wally acknowledges workload and asks the motivation question to surface the decision driver.",
        conversationNodeId: "gd-change-prompt",
        audioUrl: "/assets/audio/gd-ai-02.mp3",
      },
      {
        id: "gd-4",
        title: "Q&A hub",
        reviewerNote: "Student names the core motivation: upward mobility and better compensation.",
        conversationNodeId: "",
        userMessage: "I want to move up. I feel stuck, and I want a better-paying role.",
        userAudioUrl: "/assets/audio/gd-reply-02.mp3",
      },
      {
        id: "gd-5",
        title: "Cost & aid",
        reviewerNote: "Wally reframes upward mobility into leadership/management and tests readiness for that path.",
        conversationNodeId: "gd-leadership-prompt",
        audioUrl: "/assets/audio/gd-ai-03.mp3",
      },
      {
        id: "gd-6",
        title: "Soft inquiry",
        reviewerNote: "Student signals interest with uncertainty, opening space for practical reassurance on feasibility.",
        conversationNodeId: "",
        userMessage: "I've thought about it, but I'm not sure how realistic it is.",
        userAudioUrl: "/assets/audio/gd-reply-03.mp3",
      },
      {
        id: "gd-7",
        title: "Wally — leadership direction prompt",
        reviewerNote: "Wally normalizes uncertainty and narrows the leadership lens to people, programs, or operations.",
        conversationNodeId: "gd-guidance-prompt",
        audioUrl: "/assets/audio/gd-ai-04.mp3",
      },
      {
        id: "gd-8",
        title: "Student — people and operations",
        reviewerNote: "Student chooses a blended leadership interest: people plus operations.",
        conversationNodeId: "",
        userMessage: "Probably people and operations.",
        userAudioUrl: "/assets/audio/gd-reply-04.mp3",
      },
      {
        id: "gd-9",
        title: "Wally — leadership roles and timeline",
        reviewerNote: "Wally maps likely roles, highlights tradeoffs and upside, then asks for the student's timeline horizon.",
        conversationNodeId: "gd-leadership-paths",
        audioUrl: "/assets/audio/gd-ai-05.mp3",
      },
      {
        id: "gd-10",
        title: "Student — timeline response",
        reviewerNote: "Student sets a practical transition horizon of about one to two years.",
        conversationNodeId: "",
        userMessage: "Ideally within a year or two.",
        userAudioUrl: "/assets/audio/gd-reply-05.mp3",
      },
      {
        id: "gd-11",
        title: "Wally — priorities clarifier",
        reviewerNote: "Wally validates the timeline and asks the student to prioritize time, cost, or outcomes using button choices.",
        conversationNodeId: "gd-priority-clarifier",
        audioUrl: "/assets/audio/gd-ai-06.mp3",
      },
      {
        id: "gd-12",
        title: "Student — timeline and payoff priority",
        reviewerNote: "Student prioritizes program duration and expected return, narrowing the discussion to timeline plus outcomes.",
        conversationNodeId: "",
        userMessage: "Probably how long it takes and the payoff.",
        userAudioUrl: "/assets/audio/gd-reply-06.mp3",
      },
      {
        id: "gd-13",
        title: "Wally — timeline vs outcomes decision",
        reviewerNote: "Wally validates ROI concern, explains phased progression for working RNs, then offers timeline vs outcomes as the next decision.",
        conversationNodeId: "gd-rn-leadership-path",
        audioUrl: "/assets/audio/gd-ai-07.mp3",
      },
    ],
  },

  {
    id: "values-based",
    label: "Values-Based",
    description: "Exploratory path: uncertainty → fit → trust → inquiry.",
    steps: [
      {
        id: "vb-1",
        title: "Greeting",
        reviewerNote: "Wally opens warmly and invites the student to share what brought them here — no forms, no pitch.",
        conversationNodeId: "vb-greet",
        audioUrl: "/assets/audio/vb-01.mp3",
      },
      {
        // Step 2 — student speaks only; Wally's reply is held for step 3
        id: "vb-2",
        title: "Student shares her situation",
        reviewerNote: "Student speaks — ER nurse context, life changes, career pivot. Wally listens; his reply appears on the next slide.",
        conversationNodeId: "",
        userMessage: "I'm just checking to see if Walden is right for me. My job is too demanding, and I'm getting married next year. We plan to start a family, and I'm looking for new career options that don't require long hours or the physical demands of being an ER nurse.",
        userAudioUrl: "/assets/audio/vb-reply-01.mp3",
      },
      {
        // Step 3 — Wally's full response (two audio clips + options appear mid-playback)
        id: "vb-3",
        title: "Wally responds — priorities check",
        reviewerNote: "Wally validates the life situation before exploring options. Option buttons appear as he asks the question (second audio clip).",
        conversationNodeId: "vb-priorities",
        audioUrl:  "/assets/audio/vb-02.mp3",
        audioUrl2: "/assets/audio/vb-02b.mp3",
      },
      {
        // Step 4 — student speaks only; Wally's reply is held for step 5
        id: "vb-4",
        title: "Student — flexibility reply",
        reviewerNote: "Student names flexibility as her priority. Wally listens; his response appears on the next slide.",
        conversationNodeId: "",
        userMessage: "Flexibility and not feeling burned out all the time.",
        userAudioUrl: "/assets/audio/vb-reply-02.mp3",
      },
      {
        // Step 5 — Wally's 3-part response; bullet buttons enter with the 3rd clip
        id: "vb-5",
        title: "Wally responds — path options",
        reviewerNote: "Wally validates without judgment across three clips. Bullet buttons animate in as the third clip plays.",
        conversationNodeId: "vb-flexibility",
        audioUrl:  "/assets/audio/vb-03.mp3",
        audioUrl2: "/assets/audio/vb-03b.mp3",
        audioUrl3: "/assets/audio/vb-03c.mp3",
        suggestionsRevealProgress: 0.68,   // buttons enter when clip 3 starts
        textRevealEnd: 0.60,               // text fully revealed before clip 2 ends
      },
      {
        // Step 6 — student replies to Wally's bullet options (student only)
        id: "vb-6",
        title: "Student — combination reply",
        reviewerNote: "Student responds to the three options with a natural, unprompted combination answer.",
        conversationNodeId: "",
        userMessage: "Humm.. I think that a combination of better schedules and less physical.",
        userAudioUrl: "/assets/audio/vb-reply-03.mp3",
      },
      {
        // Step 7 — Wally's response to student's combination answer; two audio clips
        id: "vb-7",
        title: "Wally responds — path choice",
        reviewerNote: "Wally acknowledges the student's answer and offers two clear directions — healthcare or adjacent. Second clip lowers pressure before the student chooses.",
        conversationNodeId: "vb-path-choice",
        audioUrl:  "/assets/audio/vb-04.mp3",
        audioUrl2: "/assets/audio/vb-04b.mp3",
      },
      {
        // Step 8 — student picks education-focused path (student only)
        id: "vb-8",
        title: "Student — education-focused reply",
        reviewerNote: "Student selects the education-focused direction. Wally's response comes on the next slide.",
        conversationNodeId: "",
        userMessage: "Education-focused sounds interesting.",
        userAudioUrl: "/assets/audio/vb-reply-04.mp3",
      },
      {
        // Step 9 — Wally's response to "Education-focused sounds interesting"
        id: "vb-9",
        title: "Wally — education roles overview",
        reviewerNote: "Wally lists three education-role benefits as animated bullets mid-audio, then asks which path the student pictures.",
        conversationNodeId: "vb-education-roles",
        audioUrl: "/assets/audio/vb-05.mp3",
      },
      {
        // Step 10 — student chooses "working with students" (student only)
        id: "vb-10",
        title: "Student — working with students reply",
        reviewerNote: "Student picks the direct student-facing path.",
        conversationNodeId: "",
        userMessage: "I think working with students.",
        userAudioUrl: "/assets/audio/vb-reply-05.mp3",
      },
      {
        // Step 11 — Wally intro (clip A), then card 1 with clip B, card 2 with clip C
        id: "vb-11",
        title: "Wally — nurse educator path + card options",
        reviewerNote: "Clip A: intro text. Clip B: first card appears. Clip C: second card appears.",
        conversationNodeId: "vb-nurse-educator",
        audioUrl:  "/assets/audio/vb-06a.mp3",
        audioUrl2: "/assets/audio/vb-06b.mp3",
        audioUrl3: "/assets/audio/vb-06c.mp3",
        // Card 0 appears when clip B starts (progress ≥ 0.34)
        // Card 1 appears when clip C starts (progress ≥ 0.68)
        suggestionsRevealProgresses: [0.34, 0.68],
        textRevealEnd: 0.28,   // intro text fully revealed before clip B begins
      },
      {
        // Final slide — student commits and requests a meeting
        id: "vb-12",
        title: "Student — schedules a meeting",
        reviewerNote: "The student converts. End of the Values-Based journey — notice how this felt nothing like a sales call.",
        conversationNodeId: "",
        userMessage: "Yes connect me, I want to schedule a meeting for tomorrow.",
        userAudioUrl: "/assets/audio/vb-reply-06.mp3",
      },
    ],
  },
];

export function getVoiceReviewerJourney(id: string): VoiceReviewerJourney {
  return (
    VOICE_REVIEWER_JOURNEYS.find((j) => j.id === id) ?? VOICE_REVIEWER_JOURNEYS[0]
  );
}
