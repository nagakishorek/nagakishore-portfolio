"use client";

import profile from "@/content/profile";
import contact from "@/content/contact";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";

const terminalLines = [
  { prompt: "$", text: "terraform apply", color: "text-emerald-300" },
  { prompt: "✓", text: "VPC & networking provisioned", color: "text-slate-300" },
  { prompt: "✓", text: "Amazon EKS cluster ready", color: "text-slate-300" },
  { prompt: "✓", text: "CI/CD pipeline configured", color: "text-slate-300" },
  { prompt: "→", text: "Deploying with confidence", color: "text-blue-300" },
];

export default function Hero() {
  return (
    <section id="home" className="section-grid relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 text-white">
      <div className="pointer-events-none absolute -left-40 top-28 h-96 w-96 rounded-full bg-blue-600/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="text-center lg:text-left"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            CLOUD · AUTOMATION · RELIABILITY
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-slate-400">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Naga Kishore<span className="gradient-text">.</span>
          </h1>

          <div className="mt-6 min-h-[3.5rem] text-xl font-semibold text-blue-300 sm:text-2xl">
            <TypeAnimation
              sequence={[
                profile.title,
                1800,
                "AWS Cloud & Infrastructure",
                1800,
                "Kubernetes & Containers",
                1800,
                "Terraform & Infrastructure as Code",
                1800,
                "CI/CD & DevSecOps",
                1800,
              ]}
              wrapper="span"
              repeat={Infinity}
            />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 lg:mx-0 lg:text-lg">
            I build dependable cloud infrastructure and automated delivery workflows, turning complex deployments into repeatable, secure processes.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className="group inline-flex items-center gap-3 rounded-xl bg-blue-500 px-6 py-4 font-bold text-white shadow-xl shadow-blue-950/50 transition hover:-translate-y-0.5 hover:bg-blue-400">
              Explore my work <FaArrowRight className="transition group-hover:translate-x-1" />
            </a>
            <a href={contact.resume} download className="rounded-xl border border-slate-600 bg-slate-900/60 px-6 py-4 font-semibold text-slate-100 transition hover:border-blue-400 hover:bg-slate-800">
              Download resume
            </a>
          </div>

          <div className="mt-9 flex items-center justify-center gap-5 lg:justify-start">
            <span className="text-xs uppercase tracking-widest text-slate-500">Connect</span>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-2xl text-slate-400 transition hover:-translate-y-1 hover:text-white"><FaGithub /></a>
            {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-2xl text-slate-400 transition hover:-translate-y-1 hover:text-blue-400"><FaLinkedin /></a>}
            <a href={`mailto:${contact.email}`} aria-label="Send email" className="text-2xl text-slate-400 transition hover:-translate-y-1 hover:text-blue-300"><FaEnvelope /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/5 to-indigo-500/20 blur-2xl" />
          <div className="glass-panel soft-glow relative overflow-hidden rounded-[1.7rem]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                <span className="h-3 w-3 rounded-full bg-amber-300/90" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
              </div>
              <span className="font-mono text-xs text-slate-500">cloud-infrastructure.sh</span>
              <span className="text-xs text-emerald-300">● WORKFLOW</span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-300">Infrastructure workflow</p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">From code to cloud.</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">A practical view of the tools and workflows I work with.</p>
              </div>

              <div className="rounded-xl border border-slate-700/70 bg-[#050b18]/90 p-5 font-mono text-xs leading-7 sm:text-sm">
                {terminalLines.map((line) => (
                  <div key={line.text} className={line.color}>
                    <span className="mr-3 text-slate-500">{line.prompt}</span>{line.text}
                  </div>
                ))}
                <div className="mt-2 h-px bg-gradient-to-r from-blue-500/60 to-transparent" />
                <p className="mt-3 text-slate-500">workflow_status <span className="text-emerald-300">success</span></p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  ["01", "PLAN"],
                  ["02", "BUILD"],
                  ["03", "DEPLOY"],
                ].map(([number, label]) => (
                  <div key={number} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center">
                    <p className="text-lg font-black text-blue-300">{number}</p>
                    <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 hidden rounded-xl border border-blue-400/20 bg-slate-900/90 px-4 py-3 shadow-xl sm:block">
            <p className="text-xs text-slate-400">Professional experience</p>
            <p className="mt-1 text-xl font-bold text-white">6 years <span className="text-sm font-medium text-blue-300">in DevOps</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}