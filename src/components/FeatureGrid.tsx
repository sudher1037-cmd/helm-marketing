"use client";

import { motion } from "framer-motion";

interface Feature {
  title: string;
  body: string;
  glow: string;
}

const features: Feature[] = [
  {
    title: "Every account, one verdict",
    body: "All your accounts rolled into one net worth and one verdict you can actually trust: SAFE, TIGHT, or SHORTFALL.",
    glow: "rgba(167,139,250,0.18)",
  },
  {
    title: "A private AI that knows your plan",
    body: 'Ask "am I on track?" and get a grounded answer — computed entirely on-device, nothing sent anywhere.',
    glow: "rgba(88,166,255,0.18)",
  },
  {
    title: "Local-first, always",
    body: "No backend, no account creation, no analytics, no third-party SDKs. Your plan lives on your phone — full stop.",
    glow: "rgba(63,185,80,0.18)",
  },
  {
    title: "Also live: India",
    body: "RNOR windows, DTAA treaty relief, and SEPP bridges — modeled to the rupee. More countries next.",
    glow: "rgba(240,136,62,0.18)",
  },
];

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-hairline bg-glass-fill p-6"
        >
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
            style={{ background: f.glow }}
          />
          <h3 className="relative text-[17px] font-bold tracking-tight">{f.title}</h3>
          <p className="relative mt-2 text-sm leading-relaxed text-text-muted">{f.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
