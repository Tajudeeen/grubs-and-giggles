"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function IntroScreen() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const key = "gg-intro-seen";
    try {
      if (window.sessionStorage.getItem(key) === "yes") {
        setVisible(false);
        return;
      }
      window.sessionStorage.setItem(key, "yes");
    } catch {
      // Keep the intro usable when browser storage is unavailable.
    }
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 900 : 2600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="grubs-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0.15 : 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="intro-grain fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#211c18] text-[#fff9f1]"
          aria-label="Welcome to Grubs and Giggles"
          role="status"
        >
          <motion.div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: "linear-gradient(90deg, rgba(20,15,12,.88), rgba(20,15,12,.35)), url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=90')" }}
            initial={reduceMotion ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.8, ease: "easeOut" }}
          />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#f4a16b]/30" />
          <div className="absolute -bottom-40 -left-28 h-[28rem] w-[28rem] rounded-full border border-[#f4a16b]/20" />
          <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="mb-7 grid h-16 w-16 place-items-center rounded-full bg-[#e97832] text-3xl font-black tracking-[-.1em] text-white shadow-2xl shadow-black/20">g.</motion.div>
            <motion.p initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} className="text-[9px] font-bold uppercase tracking-[.38em] text-[#ffc095]">Food • moments • joy</motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="display-font mt-5 text-5xl leading-[.98] tracking-[-.06em] sm:text-7xl">Come hungry.<br /><span className="italic text-[#f4a16b]">Leave happy.</span></motion.h1>
            <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.65 }} className="mt-7 text-[10px] font-medium uppercase tracking-[.2em] text-white/65">Welcome to Grubs & Giggles</motion.p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduceMotion ? 0.2 : 1.25, delay: 0.75, ease: "easeInOut" }} className="mt-10 h-px w-28 origin-left bg-[#e97832]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
