import type { ConversationNode } from "./types";

export const START_NODE_ID = "greet";

export const CONVERSATION: Record<string, ConversationNode> = {
  greet: {
    id: "greet",
    stage: "greet",
    expression: "happy",
    text:
      "Hi, I'm your Walden University guide for exploring programs. No forms, no phone calls yet. What are you most curious about today?",
    suggestions: [
      { id: "s-interest-nursing", label: "Nursing programs", nextNodeId: "discover-nursing" },
      { id: "s-interest-business", label: "Business & MBA", nextNodeId: "discover-business" },
      { id: "s-interest-tech", label: "Tech & data", nextNodeId: "discover-tech" },
      { id: "s-interest-unsure", label: "Help me figure it out", nextNodeId: "discover-unsure" },
    ],
  },

  "discover-nursing": {
    id: "discover-nursing",
    stage: "discover",
    expression: "encouraging",
    text:
      "Great — nursing is one of our most-searched areas. Are you looking at an undergraduate path, a graduate specialization, or a shorter certificate?",
    updates: { interest: "nursing" },
    suggestions: [
      { id: "s-level-ug", label: "Undergrad (BSN)", nextNodeId: "discover-modality" },
      { id: "s-level-grad", label: "Grad (MSN / DNP)", nextNodeId: "discover-modality" },
      { id: "s-level-cert", label: "Certificate", nextNodeId: "discover-modality" },
    ],
  },
  "discover-business": {
    id: "discover-business",
    stage: "discover",
    expression: "encouraging",
    text:
      "Smart choice — our business portfolio ranges from bachelor's to executive MBAs. Which level fits where you are today?",
    updates: { interest: "business" },
    suggestions: [
      { id: "s-level-ug-b", label: "Bachelor's", nextNodeId: "discover-modality" },
      { id: "s-level-grad-b", label: "MBA", nextNodeId: "discover-modality" },
      { id: "s-level-cert-b", label: "Executive certificate", nextNodeId: "discover-modality" },
    ],
  },
  "discover-tech": {
    id: "discover-tech",
    stage: "discover",
    expression: "curious",
    text:
      "Tech moves fast — we've tuned our programs for that. What level matches your goals?",
    updates: { interest: "tech" },
    suggestions: [
      { id: "s-level-ug-t", label: "Bachelor's in CS", nextNodeId: "discover-modality" },
      { id: "s-level-grad-t", label: "M.S. Data Science", nextNodeId: "discover-modality" },
      { id: "s-level-cert-t", label: "Bootcamp certificate", nextNodeId: "discover-modality" },
    ],
  },
  "discover-unsure": {
    id: "discover-unsure",
    stage: "discover",
    expression: "concerned",
    text:
      "No pressure — plenty of people start here. Which of these feels closest to what you want next year?",
    suggestions: [
      { id: "s-help-people", label: "Help people directly", nextNodeId: "discover-nursing" },
      { id: "s-build-career", label: "Advance my career", nextNodeId: "discover-business" },
      { id: "s-build-things", label: "Build / analyze things", nextNodeId: "discover-tech" },
    ],
  },

  "discover-modality": {
    id: "discover-modality",
    stage: "discover",
    expression: "listening",
    text:
      "Perfect. How do you want to study? Flexibility is one of our strengths, so there's no wrong answer.",
    suggestions: [
      { id: "s-online", label: "Fully online", nextNodeId: "qa-overview" },
      { id: "s-campus", label: "On-campus", nextNodeId: "qa-overview" },
      { id: "s-hybrid", label: "Hybrid", nextNodeId: "qa-overview" },
    ],
  },
  "gd-change-prompt": {
    id: "gd-change-prompt",
    stage: "discover",
    expression: "listening",
    text:
      "Six days a week is a lot.\n\nWhen you think about career options, what's prompting the change right now?",
    suggestions: [],
  },
  "gd-leadership-prompt": {
    id: "gd-leadership-prompt",
    stage: "discover",
    expression: "explaining",
    text:
      "That helps. Moving up and increasing pay usually means shifting out of bedside work and into leadership or management.\n\nIs leadership something you've thought about-or are you just starting to explore it?",
    suggestions: [],
  },
  "gd-guidance-prompt": {
    id: "gd-guidance-prompt",
    stage: "discover",
    expression: "thinking",
    text:
      "That's fair. Most nurses don't get clear guidance on the path-it can feel vague from the outside.\n\nLet me ask: are you more interested in leading people, programs, or operations?",
    suggestions: [],
  },
  "gd-leadership-paths": {
    id: "gd-leadership-paths",
    stage: "qa",
    expression: "explaining",
    text:
      "That points toward roles like nurse manager, director, or administrative leadership.\n\nThese roles usually come with more responsibility-but also higher compensation and more predictable hours.\n\nWhen you think about making a move like that, what's your goal timeline?\n\nAre you thinking months, a year, or longer-term?",
    suggestions: [
      { id: "gd-timeline-months", label: "A few months", nextNodeId: "qa-overview" },
      { id: "gd-timeline-year", label: "A year", nextNodeId: "qa-overview" },
      { id: "gd-timeline-long", label: "Longer-term", nextNodeId: "qa-overview" },
    ],
  },
  "gd-priority-clarifier": {
    id: "gd-priority-clarifier",
    stage: "qa",
    expression: "explaining",
    text:
      "That's a realistic window for leadership roles-especially if you're open to school while working.\n\nMost people at this stage mainly want clarity on time, cost, and whether the payoff is worth it.\n\nWhich one matters most to you right now-how long it takes, how much it costs, or what kinds of roles and pay it can realistically lead to?",
    suggestions: [
      {
        id: "gd-priority-time",
        label: "How long it takes",
        nextNodeId: "qa-timeline",
      },
      {
        id: "gd-priority-cost",
        label: "How much it costs",
        nextNodeId: "qa-cost",
      },
      {
        id: "gd-priority-outcomes",
        label: "What kinds of roles and pay it can realistically lead to",
        nextNodeId: "qa-outcomes",
      },
    ],
  },
  "gd-rn-leadership-path": {
    id: "gd-rn-leadership-path",
    stage: "qa",
    expression: "explaining",
    text:
      "Makes sense. No one wants to invest time without a clear return.\n\nLeadership-focused nursing degrees are usually built so working RNs can move through them in phases-without stepping away from their job. The degree is often what opens the door to management and director-level roles.\n\nAt this point, would it be more helpful to:\n\nTalk through a typical timeline, or\nLook at what kinds of roles and compensation people usually aim for after?",
    suggestions: [
      {
        id: "gd-help-timeline",
        label: "Talk through a typical timeline",
        nextNodeId: "qa-timeline",
      },
      {
        id: "gd-help-roles-pay",
        label: "Look at roles and compensation outcomes",
        nextNodeId: "qa-outcomes",
      },
    ],
  },

  "qa-overview": {
    id: "qa-overview",
    stage: "qa",
    expression: "explaining",
    text:
      "Got it. Based on what you've told me, I can answer a few common questions on the spot. What would help most right now?",
    suggestions: [
      { id: "s-q-cost", label: "Cost & aid", nextNodeId: "qa-cost" },
      { id: "s-q-timeline", label: "Timeline to start", nextNodeId: "qa-timeline" },
      { id: "s-q-reqs", label: "Admission requirements", nextNodeId: "qa-reqs" },
      { id: "s-q-outcomes", label: "Career outcomes", nextNodeId: "qa-outcomes" },
    ],
  },
  "qa-cost": {
    id: "qa-cost",
    stage: "qa",
    expression: "explaining",
    text:
      "Tuition typically falls between $480 and $780 per credit, and roughly 9 of 10 students we talk to qualify for some form of aid. I can line up a full cost-of-attendance estimate when you're ready — no commitment.",
    suggestions: [
      { id: "s-more-timeline", label: "What about timeline?", nextNodeId: "qa-timeline" },
      { id: "s-more-reqs", label: "Admission requirements", nextNodeId: "qa-reqs" },
      { id: "s-ready-inquiry", label: "I'm ready — what's next?", nextNodeId: "inquiry-offer" },
    ],
  },
  "qa-timeline": {
    id: "qa-timeline",
    stage: "qa",
    expression: "explaining",
    text:
      "Most programs have multiple start dates per year. From application to first class is often 6–10 weeks, depending on your program and any transfer credits. We can map a personal timeline if you'd like.",
    suggestions: [
      { id: "s-back-cost", label: "Back to cost", nextNodeId: "qa-cost" },
      { id: "s-timeline-reqs", label: "Requirements", nextNodeId: "qa-reqs" },
      { id: "s-timeline-inquiry", label: "I'm ready — what's next?", nextNodeId: "inquiry-offer" },
    ],
  },
  "qa-reqs": {
    id: "qa-reqs",
    stage: "qa",
    expression: "explaining",
    text:
      "We look at your prior coursework, goals, and fit for the program — not a single test score. Many paths include transfer credit and experience. I can outline what typically applies to your situation.",
    suggestions: [
      { id: "s-reqs-outcomes", label: "Career outcomes", nextNodeId: "qa-outcomes" },
      { id: "s-reqs-inquiry", label: "I'm ready — what's next?", nextNodeId: "inquiry-offer" },
    ],
  },
  "qa-outcomes": {
    id: "qa-outcomes",
    stage: "qa",
    expression: "explaining",
    text:
      "Graduates in this area often move into roles that match the specialty you chose; we can share program-specific outcome summaries and alumni paths when you connect with an advisor.",
    suggestions: [
      { id: "s-outcomes-inquiry", label: "I'm ready — what's next?", nextNodeId: "inquiry-offer" },
    ],
  },
  "inquiry-offer": {
    id: "inquiry-offer",
    stage: "inquiry",
    expression: "celebrating",
    text:
      "If you're open to it, I can have an advisor follow up with details tailored to what we discussed — no pressure, no phone call unless you want one. Want to share a name and email?",
    revealsInquiry: true,
    suggestions: [
      { id: "s-inquiry-yes", label: "Yes, connect me", nextNodeId: "inquiry-done" },
    ],
  },
  "inquiry-done": {
    id: "inquiry-done",
    stage: "submitted",
    expression: "celebrating",
    text: "Use the card to send your details — an advisor can pick up from there. Ask me anything else in the meantime.",
    suggestions: [],
  },

  // ── Values-Based Journey ─────────────────────────────────────────────────

  "vb-greet": {
    id: "vb-greet",
    stage: "greet",
    expression: "happy",
    text: "Hi there—glad you stopped by.\n\nI can help you explore options and see if this fits what you're looking for right now.\n\nWhat brought you here today?",
    suggestions: [],
  },

  "vb-priorities": {
    id: "vb-priorities",
    stage: "discover",
    expression: "listening",
    text: "Thanks for sharing that. It sounds like your priorities are shifting—and you're being really thoughtful about what comes next.\n\nBefore we talk about programs or credentials, I want to understand what matters most to you right now.\n\nWhen you think about the next chapter of your career, which feels most important?",
    suggestions: [
      { id: "vb-s-control",    label: "Control over my time",      nextNodeId: "vb-flexibility" },
      { id: "vb-s-energy",     label: "Protecting my energy",       nextNodeId: "vb-flexibility" },
      { id: "vb-s-meaningful", label: "Meaningful work",            nextNodeId: "vb-flexibility" },
      { id: "vb-s-other",      label: "Something else",             nextNodeId: "vb-flexibility" },
    ],
  },

  "vb-flexibility": {
    id: "vb-flexibility",
    stage: "discover",
    expression: "thinking",
    text: "That makes a lot of sense—especially with everything you're planning personally.\n\nJust to be clear, I can't tell you what you should do—but I can help you explore options that tend to support the kind of life you're describing.\n\nBased on what you've shared, people with clinical backgrounds who want more balance often look for roles with:",
    suggestions: [
      { id: "vb-s-schedule",  label: "More predictable schedules",        nextNodeId: "vb-education" },
      { id: "vb-s-strain",    label: "Less physical and emotional strain", nextNodeId: "vb-education" },
      { id: "vb-s-purpose",   label: "A strong sense of purpose",          nextNodeId: "vb-education" },
    ],
  },

  "vb-education-roles": {
    id: "vb-education-roles",
    stage: "discover",
    expression: "explaining",
    text: "That aligns well with your goals. Education roles tend to offer:\n\n- More control over your schedule\n- Less emotional whiplash than acute care\n- A sense of impact without constant crisis\n\nThis usually involves moving into teaching, training, or curriculum-related work.\n\nTo move in that direction, do you see yourself working with students directly—or designing learning experiences behind the scenes?",
    suggestions: [],
  },

  "vb-path-choice": {
    id: "vb-path-choice",
    stage: "discover",
    expression: "thinking",
    text: "Ok! And would you prefer to stay connected to healthcare—like education, care coordination, or leadership roles—or explore adjacent paths like nurse informatics, legal nurse consulting, or healthcare recruiting?\n\nIf it helps, we can talk through just one path at a time—nothing to decide right now.\n\nWould you like to start with the option that feels less stressful to picture?",
    suggestions: [
      { id: "vb-pc-healthcare", label: "Stay connected to healthcare", nextNodeId: "vb-education" },
      { id: "vb-pc-adjacent",   label: "Explore adjacent paths",       nextNodeId: "vb-education" },
    ],
  },

  "vb-education": {
    id: "vb-education",
    stage: "discover",
    expression: "explaining",
    text: "That's helpful to know. Education-focused roles are a common and intentional move for nurses at this stage. They often offer more consistent schedules, less crisis-driven stress, and a way to use your experience without the constant physical demands.\n\nMost education roles do require an advanced degree—but many people choose programs designed to balance work, life, and long-term plans like starting a family.",
    suggestions: [
      { id: "vb-s-timeline", label: "Does it fit my timeline?",  nextNodeId: "vb-nextsteps" },
      { id: "vb-s-overview", label: "Share a program overview",  nextNodeId: "vb-nextsteps" },
    ],
  },

  "vb-nextsteps": {
    id: "vb-nextsteps",
    stage: "qa",
    expression: "explaining",
    text: "From here, I can:\n\n1. Help you think through whether this path realistically fits your timeline and lifestyle, or\n2. Share a program overview that people often explore for this kind of transition.\n\nWhat would be most helpful right now?",
    suggestions: [
      { id: "vb-s-fit",     label: "Check my timeline fit",   nextNodeId: "vb-inquiry-bridge" },
      { id: "vb-s-program", label: "See program overview",    nextNodeId: "vb-inquiry-bridge" },
    ],
  },

  "vb-nurse-educator": {
    id: "vb-nurse-educator",
    stage: "inquiry",
    expression: "happy",
    text: "That helps. Roles like nurse educator or academic instructor often require an advanced degree—but many students choose programs specifically because they can balance them with full-time work and family planning.\n\nIf you'd like, I can:",
    revealsInquiry: true,
    suggestions: [
      {
        id: "vb-ne-overview",
        label: "Connect you with a short overview tailored to nurse educators—no obligation.\nYou'll be able to see whether this path supports the life you're planning before taking any next step.",
        nextNodeId: "inquiry-done",
        imageUrl: "/assets/images/card-overview.png",
        ctaLabel: "Overview",
      },
      {
        id: "vb-ne-conversation",
        label: "If this feels aligned, the next step is usually a quick conversation to confirm fit—not to sell you anything.\nWould you like me to help set that up when you're ready?",
        nextNodeId: "inquiry-done",
        imageUrl: "/assets/images/card-conversation.png",
        ctaLabel: "Conversation",
      },
    ],
  },

  "vb-inquiry-bridge": {
    id: "vb-inquiry-bridge",
    stage: "inquiry",
    expression: "encouraging",
    text: "I can share a short overview based on what you've told me—no pressure, just clarity.\n\nAnd if you want to talk with a real person later, I can make that easy when you're ready.",
    revealsInquiry: true,
    suggestions: [
      { id: "vb-s-ready", label: "I'm ready for next steps", nextNodeId: "vb-application-ready" },
    ],
  },

  "vb-application-ready": {
    id: "vb-application-ready",
    stage: "inquiry",
    expression: "encouraging",
    text: "It sounds like this direction fits what you're looking for.\n\nThe next step—if you choose it—is usually a brief conversation to confirm fit. It's about clarity, not commitment.\n\nWould you like help taking that step?",
    revealsInquiry: true,
    suggestions: [
      { id: "vb-s-connect", label: "Yes, connect me", nextNodeId: "inquiry-done" },
    ],
  },
};
