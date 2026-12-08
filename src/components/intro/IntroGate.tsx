"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import type { InviteConfig } from "@/config/invite";
import { useInviteContext } from "@/components/providers/InviteProviders";
import { JharokaIntro } from "./JharokaIntro";
import { CurtainIntro } from "./CurtainIntro";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { ScrollIntro } from "./ScrollIntro";

interface IntroGateProps {
  config: InviteConfig;
}

export function IntroGate({ config }: IntroGateProps) {
  const { isOpened, markOpened, startMusic } = useInviteContext();

  const handleStartOpen = () => {
    startMusic();
  };

  const handleComplete = () => {
    markOpened();
  };

  const renderVariant = () => {
    switch (config.features.intro) {
      case "curtain":
        return (
          <CurtainIntro
            config={config}
            onStartOpen={handleStartOpen}
            onComplete={handleComplete}
          />
        );
      case "envelope":
        return (
          <EnvelopeIntro
            config={config}
            onStartOpen={handleStartOpen}
            onComplete={handleComplete}
          />
        );
      case "scroll":
        return (
          <ScrollIntro
            config={config}
            onStartOpen={handleStartOpen}
            onComplete={handleComplete}
          />
        );
      case "jharoka":
      default:
        return (
          <JharokaIntro
            config={config}
            onStartOpen={handleStartOpen}
            onComplete={handleComplete}
          />
        );
    }
  };

  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          key="intro-gate"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50"
        >
          {renderVariant()}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
