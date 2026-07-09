"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CurtainSlider } from "./CurtainSlider";
import { basePath } from "@/lib/basePath";

const screens = [
  { key: "01_Verdict_Dashboard", label: "Dashboard" },
  { key: "02_Net_Worth", label: "Net worth" },
  { key: "05_AI_Assistant", label: "AI Assist" },
  { key: "06_India_FIRE", label: "India" },
];

export function AppPreview() {
  const [active, setActive] = useState(0);
  const current = screens[active];

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <CurtainSlider
            darkSrc={`${basePath}/screens/dark/${current.key}.jpg`}
            lightSrc={`${basePath}/screens/light/${current.key}.jpg`}
            alt={current.label}
          />
        </motion.div>
      </AnimatePresence>

      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {screens.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
              i === active
                ? "border-helm-green/40 bg-helm-green/10 text-helm-green"
                : "border-glass-stroke text-text-muted hover:text-text"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
