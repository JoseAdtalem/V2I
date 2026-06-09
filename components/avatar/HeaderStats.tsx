"use client";

import { motion } from "framer-motion";
import { BookOpen, Compass, Target } from "lucide-react";
import type { Personalization, Stage } from "@/lib/types";

interface HeaderStatsProps {
  stage: Stage;
  personalization: Personalization;
  exchanges: number;
}

export function HeaderStats({ stage, personalization, exchanges }: HeaderStatsProps) {
  const programs = personalization.interest ? 1 : 0;
  const match = matchScore(stage, personalization);

  return (
    <div className="grid grid-cols-3 gap-3">
      <StatCard
        icon={<Compass className="h-4 w-4" />}
        label="Programs explored"
        value={`${programs}`}
        hint={personalization.interest ? capitalize(personalization.interest) : "—"}
      />
      <StatCard
        icon={<BookOpen className="h-4 w-4" />}
        label="Questions answered"
        value={`${Math.max(0, exchanges - 1)}`}
        hint={stage === "qa" ? "In discovery" : stage === "inquiry" ? "Ready" : ""}
      />
      <StatCard
        icon={<Target className="h-4 w-4" />}
        label="Match score"
        value={`${match}%`}
        hint={match >= 70 ? "Strong fit" : match >= 40 ? "Warming up" : "Getting to know you"}
        progress={match}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  progress,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  progress?: number;
}) {
  return (
    <div className="glass rounded-2xl p-3">
      <div className="mb-1 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/60">
        <span className="text-genie-mint">{icon}</span>
        {label}
      </div>
      <div className="text-xl font-semibold text-white">{value}</div>
      {hint ? <div className="mt-0.5 text-[11px] text-white/60">{hint}</div> : null}
      {progress != null ? (
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-genie-mint to-genie-teal"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          />
        </div>
      ) : null}
    </div>
  );
}

function capitalize(s: string) {
  return s.slice(0, 1).toUpperCase() + s.slice(1);
}

function matchScore(stage: Stage, p: Personalization): number {
  let score = 0;
  if (p.interest) score += 30;
  if (p.level) score += 15;
  if (p.modality) score += 15;
  if (stage === "qa") score += 15;
  if (stage === "inquiry") score += 20;
  if (stage === "submitted") score = 100;
  return Math.min(100, score);
}
