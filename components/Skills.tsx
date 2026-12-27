"use client";

import skills from "@/content/skills";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Tools of the trade</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Technical <span className="gradient-text">toolkit.</span></h2>
          <p className="mt-5 leading-7 text-slate-400">
            Technologies I use to build, automate, deploy and support cloud-native systems.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
              className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/55 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/[0.06] hover:shadow-xl hover:shadow-blue-950/20"
            >
              <div className="mb-4 text-blue-300 transition duration-300 group-hover:scale-110 group-hover:text-cyan-200">
                {skill.icon}
              </div>
              <h3 className="text-sm font-semibold text-slate-200 sm:text-base">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}