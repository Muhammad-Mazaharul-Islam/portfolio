import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { profile } from "../data/mock";
import InteractiveBackground from "./InteractiveBackground";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 lg:px-8 pt-24 pb-20 overflow-hidden"
    >
      <InteractiveBackground />

      {/* accent glow */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,46,46,0.18), transparent 60%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF2E2E] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF2E2E]" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              Available for new projects
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#EAEAEA] leading-[1.05]"
          >
            {profile.name}.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-2xl sm:text-3xl text-[#9CA3AF] font-light"
          >
            {profile.role}
            <span className="text-[#FF2E2E]">.</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base sm:text-lg text-[#9CA3AF] leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#FF2E2E] text-white text-sm font-medium hover:bg-[#e62828] transition-colors duration-200"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/10 text-[#EAEAEA] text-sm font-medium hover:border-[#EAEAEA]/40 transition-colors duration-200"
            >
              Contact me
            </button>
          </motion.div>
        </motion.div>

        <motion.button
          onClick={() => scrollTo("about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#9CA3AF] hover:text-[#EAEAEA] transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;