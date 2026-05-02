import React from "react";
import { motion } from "framer-motion";
import { profile } from "../data/mock";

const stats = [
  { value: "5+", label: "Years experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "12k+", label: "Daily users impacted" },
];

const About = () => {
  return (
    <section id="about" className="px-6 lg:px-8 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="h-px w-8 bg-[#FF2E2E]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#9CA3AF]">
            About
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAEAEA] leading-tight">
              Building interfaces that feel{" "}
              <span className="text-[#9CA3AF]">
                effortless
              </span>
              <span className="text-[#FF2E2E]">.</span>
            </h2>
            <p className="mt-6 text-[#9CA3AF] leading-relaxed text-base sm:text-lg">
              {profile.about}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-end gap-6"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between border-b border-white/5 pb-4"
              >
                <span className="text-3xl font-semibold text-[#EAEAEA] tracking-tight">
                  {s.value}
                </span>
                <span className="text-sm text-[#9CA3AF]">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;