"use client";

type ProjectHypothesisModalProps = {
  onContinue: () => void;
  footerNote?: string;
};

export function ProjectHypothesisModal({
  onContinue,
  footerNote = "Read this before exploring the prototypes below.",
}: ProjectHypothesisModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030e16]/75 px-6 py-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hypothesis-modal-title"
    >
      <div className="flex max-h-[min(90dvh,820px)] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-genie-mint/35 bg-[#06232d] shadow-[0_30px_70px_rgba(0,0,0,0.65)]">
        <div className="h-1 w-full shrink-0 bg-gradient-to-r from-genie-teal via-genie-mint to-walden-secondaryGold" />

        <div className="overflow-y-auto px-6 pb-6 pt-7 sm:px-8 sm:pb-7">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-genie-mint/40 bg-genie-mint/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-genie-mint">
              Project Context
            </span>
            <h2
              id="hypothesis-modal-title"
              className="text-2xl font-extrabold leading-tight text-white sm:text-3xl"
            >
              Hypothesis of this Project
            </h2>
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-white/75 sm:text-[15px] sm:leading-7">
            <p>
              The dominant paradigm for conversational AI interfaces borrows heavily from the visual
              and behavioral language of search — a text field, a submit action, a list of results.
              While functional, this pattern frames the interaction as a query transaction rather
              than a human exchange. The central hypothesis of this project is that an
              inquiry-based AI interface can and should feel fundamentally different: not a faster
              search box, but a presence.
            </p>
            <p>
              Humans do not experience curiosity, confusion, or discovery through keystrokes alone.
              We read facial expressions, interpret hesitation, and respond to warmth. When an AI
              assistant is stripped of any embodied quality — reduced to blinking cursors and
              returned text — it signals to the user that the exchange is mechanical, not relational.
              This creates a psychological distance that limits the depth of inquiry a user is
              willing to pursue.
            </p>
            <p>
              This project proposes that an animated, expressive avatar can bridge that gap. By
              giving the AI a visual identity that responds — however abstractly — to the rhythm of
              a conversation, the interface shifts from tool to interlocutor. The hypothesis is
              not that users will be deceived into thinking they are speaking with a human. Rather,
              it is that the experience of being heard, acknowledged, and responded to by something
              that visibly reacts will meaningfully increase engagement, trust, and the quality of
              inquiry users bring to the interaction.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-genie-mint/20 pt-5 sm:flex-row sm:items-center">
            <p className="max-w-md text-xs leading-relaxed text-white/45 sm:text-sm">{footerNote}</p>
            <button
              type="button"
              onClick={onContinue}
              className="shrink-0 rounded-xl bg-gradient-to-r from-genie-teal to-genie-mint px-7 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#032726] shadow-[0_0_24px_rgba(0,201,163,0.45)] transition hover:brightness-110"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
