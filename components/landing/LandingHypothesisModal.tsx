"use client";

import { useState } from "react";

import { ProjectHypothesisModal } from "@/components/shared/ProjectHypothesisModal";

export function LandingHypothesisModal() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <ProjectHypothesisModal
      onContinue={() => setVisible(false)}
      footerNote="Read this before exploring the Voice and Avatar prototypes below."
    />
  );
}
