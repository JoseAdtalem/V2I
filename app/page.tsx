import { ArrowUpRight, Bot, ChevronDown, Mic } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LandingHypothesisModal } from "@/components/landing/LandingHypothesisModal";

export default function LandingPage() {
  return (
    <main className="relative min-h-[100dvh] bg-voice-canvas text-white">
      <LandingHypothesisModal />
      <BackdropOrbs />

      <div className="relative z-20 border-b border-black/10 bg-white">
        <div className="mx-auto flex h-24 max-w-6xl items-center justify-start px-4 sm:h-28">
          <Image
            src="/assets/images/walden-logo.png"
            alt="Walden University"
            width={640}
            height={120}
            priority
            className="h-auto w-[260px] max-w-full sm:w-[420px] md:w-[560px]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-14 sm:py-20">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            POC by Jose Henriquez
          </span>
          <nav className="flex flex-wrap gap-2" aria-label="Prototype demos">
            <Link
              href="/avatar"
              className="inline-flex items-center rounded-full border border-genie-mint/45 bg-genie-mint/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-genie-mint hover:bg-genie-mint/25"
            >
              Avatar demo
            </Link>
            <Link
              href="/voice"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 hover:bg-white/12"
            >
              Voice demo
            </Link>
          </nav>
        </header>

        <section className="mt-12 max-w-4xl sm:mt-20">
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            Two UX Directions. One Shared Promise.
            <br />
            Confident answers-before the inquiry.
          </h1>
          <p className="mt-4 text-base text-white/75 sm:text-lg">
            Explore two interactive mockups of an AI-powered virtual companion designed to help
            prospective students research programs, get personalized answers, and move forward with
            confidence-without a phone call or form as the first step.
          </p>
          <p className="mt-3 text-base text-white/70 sm:text-lg">
            This project explores how conversational AI can better support prospective students
            during the most uncertain part of their journey: figuring out whether taking the next
            step is even worth it.
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
          <VoiceJourneyCard />
          <AvatarJourneyCard />
        </section>

        <section className="mt-12 space-y-6">
          <InfoCard title="The Problem">
            <p>
              Prospective students are expected to commit early-to an inquiry, a call, or a
              form-before they have clarity. The result is hesitation, anxiety, or abandonment.
            </p>
            <p className="mt-2">
              This experience reframes the AI assistant as a decision-support companion, not a
              lead-capture tool.
            </p>
          </InfoCard>

          <InfoCard title="Process: User Research">
            <p>
              To ground the experience in real decision-making behaviors, I interviewed recently
              graduated registered nurses to understand how they researched programs, evaluated
              trade-offs, and decided when (or whether) to inquire.
            </p>
            <p className="mt-3 text-white/85">Participant profile</p>
            <ul className="mt-2 space-y-1 text-white/70">
              <li>Ages 24-29</li>
              <li>Fewer than 7 years of work experience</li>
              <li>Full-time employees</li>
              <li>Gen Z (all women)</li>
            </ul>
            <p className="mt-4 text-white/85">Key insights</p>
            <ul className="mt-2 space-y-1 text-white/70">
              <li>Pragmatic and financially cautious</li>
              <li>Highly aware of mental health and burnout</li>
              <li>Value flexibility, mentorship, and balance over long-term corporate loyalty</li>
              <li>View jobs as a means to an end-not an identity</li>
            </ul>
          </InfoCard>

          <InfoCard title="Personas in Focus">
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-white">Persona 1 - Goal-Driven</h3>
                <p className="mt-1 text-white/70">Mindset: Advancement-oriented, outcome-focused</p>
                <p className="mt-1 text-white/70">
                  Inquiry objective: Identify the most direct path to career advancement and
                  understand timelines, cost, and ROI
                </p>
                <p className="mt-2 text-white/85">Motives:</p>
                <ul className="mt-1 space-y-1 text-white/70">
                  <li>Higher income</li>
                  <li>Leadership or management opportunities</li>
                  <li>Clear micro-steps from goal to goal</li>
                </ul>
                <p className="mt-2 text-white/70">
                  This persona values efficiency, structure, and clarity. They want answers quickly-and
                  a roadmap they can act on.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-white">Persona 2 - Values-Based</h3>
                <p className="mt-1 text-white/70">Mindset: Life-led, reflective, alignment-focused</p>
                <p className="mt-1 text-white/70">
                  Inquiry objective: Understand which career path supports personal priorities,
                  well-being, and long-term life goals
                </p>
                <p className="mt-2 text-white/85">Motives:</p>
                <ul className="mt-1 space-y-1 text-white/70">
                  <li>Better work-life balance</li>
                  <li>Reduced burnout</li>
                  <li>Work that fits evolving life circumstances</li>
                </ul>
                <p className="mt-2 text-white/70">
                  This persona values reassurance, clarity, and emotional safety. They want to feel
                  confident before committing to any next step.
                </p>
              </div>
            </div>
          </InfoCard>

          <InfoCard title="Competitive Audit">
            <p>A review of peer institutions revealed that most chatbot and inquiry flows:</p>
            <ul className="mt-2 space-y-1 text-white/70">
              <li>Prioritize lead capture over clarity</li>
              <li>Push users toward forms too early</li>
              <li>Offer generic answers that reset context each turn</li>
            </ul>
            <p className="mt-2 text-white/70">
              This project intentionally explores an alternative model: AI as a guide, not a gatekeeper.
            </p>
          </InfoCard>

          <InfoCard title="Key UX Success Principles">
            <ul className="list-disc space-y-2 pl-6 text-white/70 marker:text-white/60">
              <li><span className="text-white/85">Progressive disclosure:</span> Surface the right information at the right moment-without overwhelming users.</li>
              <li><span className="text-white/85">Perceived intelligence:</span> The assistant should recognize context and adapt, not start from scratch every turn.</li>
              <li><span className="text-white/85">Trust architecture:</span> Be clear about what the AI can and cannot do. Make human escalation easy. Maintain a consistent, reassuring voice.</li>
              <li><span className="text-white/85">Emotional design:</span> Prospective students are often anxious. Tone, pacing, and punctuation shape psychological safety.</li>
              <li><span className="text-white/85">Accessibility & inclusion:</span> Conversational UX must work across devices, reading levels, and assistive technologies. Mobile-first by default.</li>
              <li><span className="text-white/85">Efficiency:</span> Interacting with the AI should be faster and easier than interacting with a human. Natural conversation. Context-aware responses.</li>
            </ul>
          </InfoCard>

          <InfoCard title="How to Explore the Mockups">
            <p>
              Each prototype represents a different UX direction tailored to one primary
              decision-making style.
            </p>
            <p className="mt-2">
              Both share the same underlying promise-but adapt tone, pacing, and guidance based on
              user intent.
            </p>
          </InfoCard>
        </section>
      </div>
    </main>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-3xl border border-white/40 bg-white/5 p-5 text-base text-white/80 backdrop-blur sm:p-6">
      <h2 className="text-2xl font-semibold leading-tight text-white">{title}</h2>
      <div className="mt-3 leading-7">{children}</div>
    </article>
  );
}

function VoiceJourneyCard() {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-walden-secondaryGold/70 bg-white/5 p-6 backdrop-blur">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-aura-violet/60 via-aura-magenta/50 to-aura-indigo/50 opacity-60 blur-3xl"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/60">POC 1</span>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aura-violet/25 text-white">
            <Mic className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-semibold">Voice Orb</h2>
            <p className="text-xs text-white/60">Aura-style, voice-first</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/75">
          Minimal, dark canvas with an animated gradient orb. Choose a journey, then open the reviewer flow.
        </p>
        <ul className="mt-4 space-y-1.5 text-xs text-white/65">
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>4 orb states - idle, listening, thinking, speaking</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>Suggestion chips stand in for real STT (phase 2 swap)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>Inquiry revealed after value is delivered</span>
          </li>
        </ul>

        <form action="/voice" method="get" className="mt-5 flex items-center gap-2">
          <label htmlFor="voice-journey" className="sr-only">
            Choose voice journey
          </label>
          <div className="relative flex-1">
            <select
              id="voice-journey"
              name="journey"
              defaultValue="goal-driven"
              className="w-full appearance-none rounded-xl border border-white/25 bg-[#123948] px-3 py-2.5 pr-9 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] outline-none transition focus:border-aura-cyan/70 focus:ring-2 focus:ring-aura-cyan/35"
              style={{ color: "#f3fbff", backgroundColor: "#123948" }}
            >
              <option value="goal-driven" className="bg-[#0d2028] text-white">
                Goal-Driven Journey
              </option>
              <option value="values-based" className="bg-[#0d2028] text-white">
                Values-Based Journey
              </option>
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
          >
            Open <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function AvatarJourneyCard() {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-walden-secondaryGold/70 bg-white/5 p-6 backdrop-blur">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-genie-mint/60 via-genie-teal/50 to-genie-leaf/50 opacity-60 blur-3xl"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/60">POC 2</span>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-genie-mint/25 text-genie-leaf">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-semibold">Avatar</h2>
            <p className="text-xs text-white/60">Character-led, chat-first</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/75">
          Expressive mascot with a home surface for tools, stats, and scoped chats. Choose a
          journey, then open the avatar flow.
        </p>
        <ul className="mt-4 space-y-1.5 text-xs text-white/65">
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>5 expression states driven by the engine</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>Home with tool tiles, match score, and quick chats</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
            <span>Same conversation engine - same inquiry outcome</span>
          </li>
        </ul>

        <form action="/avatar" method="get" className="mt-5 flex items-center gap-2">
          <label htmlFor="avatar-journey" className="sr-only">
            Choose avatar journey
          </label>
          <div className="relative flex-1">
            <select
              id="avatar-journey"
              name="journey"
              defaultValue="values-based"
              className="w-full appearance-none rounded-xl border border-white/25 bg-[#123948] px-3 py-2.5 pr-9 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] outline-none transition focus:border-genie-mint/70 focus:ring-2 focus:ring-genie-mint/35"
              style={{ color: "#f3fbff", backgroundColor: "#123948" }}
            >
              <option value="goal-driven" disabled className="bg-[#0d2028] text-white/40">
                Goal-Driven Journey
              </option>
              <option value="values-based" className="bg-[#0d2028] text-white">
                Values-Based Journey
              </option>
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
          >
            Open <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function PocCard({
  href,
  tone,
  badge,
  icon,
  title,
  subtitle,
  blurb,
  bullets,
}: {
  href: string;
  tone: "voice" | "avatar";
  badge: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  blurb: string;
  bullets: string[];
}) {
  const accent =
    tone === "voice"
      ? "from-aura-violet/60 via-aura-magenta/50 to-aura-indigo/50"
      : "from-genie-mint/60 via-genie-teal/50 to-genie-leaf/50";
  const iconBg = tone === "voice" ? "bg-aura-violet/25 text-white" : "bg-genie-mint/25 text-genie-leaf";

  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-3xl border border-walden-secondaryGold/70 bg-white/5 p-6 backdrop-blur transition-transform hover:-translate-y-0.5"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br ${accent} opacity-60 blur-3xl`}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/60">{badge}</span>
          <span className="inline-flex items-center gap-1 text-xs text-white/70 group-hover:text-white">
            Open <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
            {icon}
          </span>
          <div>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-xs text-white/60">{subtitle}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/75">{blurb}</p>
        <ul className="mt-4 space-y-1.5 text-xs text-white/65">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-1 block h-1 w-1 rounded-full bg-white/50" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function BackdropOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-aura-violet/30 blur-3xl" />
      <div className="absolute right-[-8rem] top-40 h-72 w-72 rounded-full bg-aura-magenta/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-aura-indigo/25 blur-3xl" />
    </div>
  );
}
