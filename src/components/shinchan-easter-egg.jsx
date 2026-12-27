import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function ShinchanSticker({ src, alt, className = "", title }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              rotate: [0, -5, 5, -3, 0],
              scale: 1.06,
              transition: { duration: 0.45 },
            }
      }
      title={title}
      className={`select-none ${className}`}
    >
      <img
        src={src}
        alt={alt}
        style={{ imageRendering: "auto" }}
        className="h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(239,68,68,0.25)]"
      />
    </motion.div>
  );
}

export function ShinchanPeekingSticker() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none -mb-2 flex justify-end pr-4 sm:-mb-3 sm:pr-8">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative h-20 w-20 sm:h-28 sm:w-28"
      >
        <img
          src="/shinchan/peek.gif"
          alt="Peeking Shinchan sticker"
          className="h-full w-full object-contain object-bottom drop-shadow-[0_0_16px_rgba(239,68,68,0.35)]"
        />
      </motion.div>
    </div>
  );
}

export function ShinchanHoverBubble({ message, children }) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="tooltip"
            className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-xl border border-red-500/45 bg-[#16080a]/95 px-3 py-1.5 text-[11px] font-medium text-zinc-100 shadow-[0_0_20px_rgba(239,68,68,0.28)] backdrop-blur-md"
          >
            {message}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-red-500/45 bg-[#16080a]"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
      {children}
    </div>
  );
}
