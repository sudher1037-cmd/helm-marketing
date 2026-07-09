"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";

interface CurtainSliderProps {
  darkSrc: string;
  lightSrc: string;
  alt: string;
}

/**
 * A before/after "curtain" reveal: the dark-mode screenshot sits on top,
 * clipped to a draggable handle's x position, with the light-mode
 * screenshot as the base layer underneath. The handle tracks the pointer
 * 1:1 (direct manipulation) but gets elastic/spring behavior at the two
 * edges via dragElastic + dragTransition, rather than lagging behind the
 * finger everywhere — a lagging curtain would feel disconnected from the
 * drag itself.
 */
export function CurtainSlider({ darkSrc, lightSrc, alt }: CurtainSliderProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.offsetWidth;
      setWidth(w);
      x.set(w / 2);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clipPath = useTransform(x, (v) => `inset(0 ${Math.max(0, width - v)}px 0 0)`);
  const handleLeft = useTransform(x, (v) => `${v}px`);

  return (
    <div className="relative mx-auto w-full max-w-[300px] select-none">
      <div
        ref={frameRef}
        className="relative aspect-[9/19.3] w-full overflow-hidden rounded-[2.6rem] border border-white/10 bg-black shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
      >
        {/* Light mode — base layer, always fully rendered */}
        <Image
          src={lightSrc}
          alt={`${alt} — light mode`}
          fill
          sizes="300px"
          className="pointer-events-none object-cover"
          draggable={false}
          priority
        />

        {/* Dark mode — clipped top layer, reveal follows the handle */}
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <Image
            src={darkSrc}
            alt={`${alt} — dark mode`}
            fill
            sizes="300px"
            className="pointer-events-none object-cover"
            draggable={false}
          />
        </motion.div>

        {/* Divider line */}
        <motion.div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/60"
          style={{ left: handleLeft }}
        />

        {/* Notch overlay (purely cosmetic, sits above both layers) */}
        <div className="pointer-events-none absolute left-1/2 top-2 h-4 w-24 -translate-x-1/2 rounded-full bg-black/90" />

        {/* Draggable handle */}
        <motion.div
          ref={handleRef}
          drag="x"
          dragConstraints={frameRef}
          dragElastic={0.08}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 420, bounceDamping: 26 }}
          style={{ x, top: "50%", translateY: "-50%", left: -22 }}
          whileDrag={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className="absolute z-10 flex h-11 w-11 cursor-grab items-center justify-center rounded-full border border-white/20 bg-white/95 shadow-lg backdrop-blur active:cursor-grabbing"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M6 3L2 8L6 13M10 3L14 8L10 13"
              stroke="#111318"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      <p className="mt-5 text-center font-mono-brand text-xs uppercase tracking-[0.14em] text-text-faint">
        drag to compare &middot; dark &harr; light
      </p>
    </div>
  );
}
