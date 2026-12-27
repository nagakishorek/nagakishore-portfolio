"use client";

import projects from "@/content/projects";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaCodeBranch } from "react-icons/fa6";

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden border-y border-white/5 bg-slate-950/70 px-6 py-28 text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Selected work · Hands-on engineering</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Projects that bring<br /><span className="gradient-text">ideas into production.</span></h2>
          </div>
          <p className="max-w-md leading-7 text-slate-400">
            A closer look at cloud infrastructure, Infrastructure as Code and secure delivery workflows.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-950/30"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 opacity-70 transition group-hover:opacity-100" />
              <div className="mb-7 flex items-center justify-between">
                <span className="font-mono text-sm text-blue-300">PROJECT / 0{index + 1}</span>
                <span className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-blue-300"><FaCodeBranch /></span>
              </div>

              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">{project.title}</h3>
              <p className="mt-4 flex-grow text-sm leading-7 text-slate-400">{project.description}</p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((item) => (
                  <span key={item} className="rounded-lg border border-blue-300/10 bg-blue-400/[0.07] px-2.5 py-1.5 text-[11px] font-medium text-blue-200">
                    {item}
                  </span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="mt-8 inline-flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-slate-200 transition hover:text-cyan-300"
                >
                  Explore repository <FaArrowUpRightFromSquare className="text-xs" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}