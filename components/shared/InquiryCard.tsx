"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, Sparkles, User } from "lucide-react";
import { useState } from "react";
import type { Personalization } from "@/lib/types";

interface InquiryCardProps {
  open: boolean;
  tone?: "voice" | "avatar";
  personalization: Personalization;
  submitted: boolean;
  onSubmit: (p: Partial<Personalization>) => void;
  onClose?: () => void;
}

export function InquiryCard({
  open,
  tone = "voice",
  personalization,
  submitted,
  onSubmit,
  onClose,
}: InquiryCardProps) {
  const [name, setName] = useState(personalization.name ?? "");
  const [email, setEmail] = useState(personalization.email ?? "");

  const palette =
    tone === "voice"
      ? {
          container: "border-white/15 bg-ink-900/90",
          accent: "text-aura-magenta",
          btn: "bg-gradient-to-r from-aura-violet to-aura-magenta hover:brightness-110",
          ring: "focus:ring-aura-violet/60",
        }
      : {
          container: "border-genie-mint/30 bg-genie-deep/90",
          accent: "text-genie-mint",
          btn: "bg-gradient-to-r from-genie-mint to-genie-teal text-genie-deep hover:brightness-105",
          ring: "focus:ring-genie-mint/60",
        };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="inquiry-backdrop"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            key="inquiry-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className={`w-full max-w-md rounded-3xl border p-6 shadow-glass text-white ${palette.container}`}
          >
            {submitted ? (
              <SubmittedView tone={tone} name={name} />
            ) : (
              <div>
                <div className={`mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-widest ${palette.accent}`}>
                  <Sparkles className="h-4 w-4" />
                  Soft inquiry
                </div>
                <h2 className="text-xl font-semibold leading-tight">
                  Let an advisor pick this up on your schedule.
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  We&apos;ll send what we&apos;ve talked about — {summarize(personalization)} — so you
                  don&apos;t have to repeat yourself. No phone call unless you ask for one.
                </p>
                <form
                  className="mt-5 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    onSubmit({ name, email });
                  }}
                >
                  <Field
                    icon={<User className="h-4 w-4" />}
                    ring={palette.ring}
                    placeholder="Your name"
                    value={name}
                    onChange={setName}
                    autoComplete="name"
                  />
                  <Field
                    icon={<Mail className="h-4 w-4" />}
                    ring={palette.ring}
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    autoComplete="email"
                  />
                  <div className="flex items-center justify-between gap-3 pt-2">
                    {onClose ? (
                      <button
                        type="button"
                        onClick={onClose}
                        className="text-sm text-white/60 hover:text-white/90"
                      >
                        Maybe later
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      type="submit"
                      disabled={!name.trim() || !email.trim()}
                      className={`rounded-full px-5 py-2.5 text-sm text-white shadow-lg disabled:cursor-not-allowed disabled:opacity-50 ${palette.btn}`}
                    >
                      Send to advisor
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Field({
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
  ring,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  ring: string;
}) {
  return (
    <label
      className={`flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 focus-within:ring-2 ${ring}`}
    >
      <span className="text-white/50">{icon}</span>
      <input
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        autoComplete={autoComplete}
      />
    </label>
  );
}

function SubmittedView({ tone, name }: { tone: "voice" | "avatar"; name: string }) {
  const accent = tone === "voice" ? "text-aura-magenta" : "text-genie-mint";
  return (
    <div className="text-center">
      <CheckCircle2 className={`mx-auto h-12 w-12 ${accent}`} />
      <h2 className="mt-3 text-xl font-semibold">
        You&apos;re set{name ? `, ${name.split(" ")[0]}` : ""}.
      </h2>
      <p className="mt-2 text-sm text-white/70">
        An advisor will follow up within one business day with next steps tailored to what you
        shared. No call unless you invite one.
      </p>
    </div>
  );
}

function summarize(p: Personalization) {
  const parts: string[] = [];
  if (p.interest) parts.push(`interest in ${p.interest}`);
  if (p.level) parts.push(p.level);
  if (p.modality) parts.push(p.modality);
  if (parts.length === 0) return "your questions so far";
  return parts.join(", ");
}
