import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, ArrowUpRight } from "lucide-react";
import { projects } from "../data/mock";

const Projects = () => {
  return (
    <section id="projects" className="px-6 lg:px-8 py-24 sm:py-32">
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
            Selected work
          </span>
        </motion.div>

        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAEAEA]">
            Projects
          </h2>
          <p className="text-[#9CA3AF] max-w-md text-sm">
            A few products I&apos;ve had the pleasure of designing and building.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative bg-[#111111] border border-white/5 rounded-2xl overflow-hidden hover:border-[#FF2E2E]/30 hover:shadow-[0_20px_60px_-20px_rgba(255,46,46,0.25)] transition-[border-color,box-shadow,transform] duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0B]">
                <img
                  src={project.cover}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                <div className="absolute top-3 right-3 h-9 w-9 rounded-full bg-[#0B0B0B]/80 backdrop-blur border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={16} className="text-[#FF2E2E]" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#EAEAEA] tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/5 text-[#9CA3AF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-5 pt-5 border-t border-white/5">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#EAEAEA] hover:text-[#FF2E2E] transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#9CA3AF] hover:text-[#EAEAEA] transition-colors"
                  >
                    <Code2 size={14} />
                    Source
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;