"use client";

import profile from "@/content/profile";
import contact from "@/content/contact";
import { motion } from "framer-motion";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";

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
          className="relative mx-auto w-full max-w-2xl"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-indigo-500/20 blur-2xl" />
          <div className="glass-panel soft-glow relative overflow-hidden rounded-[1.7rem] p-2 sm:p-3">
            <div className="flex items-center justify-between px-3 py-3 sm:px-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">Architecture spotlight</p>
                <h2 className="mt-1 text-base font-bold text-white sm:text-lg">My AWS EKS &amp; DevSecOps workflow</h2>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-emerald-300">END TO END</span>
            </div>
            <Image
              src="/devops-architecture.svg"
              alt="Architecture diagram showing GitHub source code, GitHub Actions, DevSecOps security scanning, Terraform provisioning, and workloads running on Amazon EKS inside an AWS VPC."
              width={1400}
              height={900}
              priority
              unoptimized
              className="h-auto w-full rounded-xl border border-cyan-400/20"
            />
            <p className="px-3 pb-2 pt-3 text-center text-xs leading-5 text-slate-400">
              Source control → security gates → Infrastructure as Code → Kubernetes delivery
            </p>
          </div>
          <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-blue-400/20 bg-slate-900/95 px-4 py-3 shadow-xl sm:block">
            <p className="text-xs text-slate-400">Cloud &amp; DevOps experience</p>
            <p className="mt-1 text-lg font-bold text-white">6 years <span className="text-xs font-medium text-blue-300">building &amp; automating</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}