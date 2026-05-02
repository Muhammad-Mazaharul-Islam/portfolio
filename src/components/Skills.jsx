import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/mock";

const Skills = () => {
  return (
    <section id="skills" className="px-6 lg:px-8 py-24 sm:py-32">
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
            Skills
          </span>
        </motion.div>

        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAEAEA]">
            Tools I use every day
          </h2>
          <p className="text-[#9CA3AF] max-w-md text-sm">
            A focused stack I trust for shipping production-grade frontends fast.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative bg-[#111111] border border-white/5 rounded-xl p-5 hover:border-[#FF2E2E]/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="h-10 w-10 rounded-lg bg-white/[0.03] flex items-center justify-center group-hover:bg-[#FF2E2E]/10 transition-colors duration-300">
                    <Icon
                      size={20}
                      className="text-[#EAEAEA] group-hover:text-[#FF2E2E] transition-colors duration-300"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                    {skill.level}
                  </span>
                </div>
                <p className="text-[#EAEAEA] font-medium">{skill.name}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;