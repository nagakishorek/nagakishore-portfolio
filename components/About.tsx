"use client";

import { motion } from "framer-motion";
import profile from "@/content/profile";

const focusAreas = [
  { number: "01", title: "Cloud infrastructure", detail: "AWS services, networking and scalable environments" },
  { number: "02", title: "Infrastructure as Code", detail: "Reusable Terraform modules and consistent provisioning" },
  { number: "03", title: "Container platforms", detail: "Docker, Kubernetes and EKS-based workloads" },
  { number: "04", title: "Delivery automation", detail: "CI/CD pipelines with integrated security checks" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-white/5 bg-slate-950/70 px-6 py-28 text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative flex h-64 w-64 items-center justify-center rounded-[2.5rem] border border-blue-300/25 bg-gradient-to-br from-blue-500/20 via-slate-900 to-cyan-500/10 shadow-2xl shadow-blue-950/40 sm:h-72 sm:w-72">
            <div className="absolute inset-3 rounded-[2rem] border border-white/10" />
            <span className="gradient-text text-7xl font-black tracking-tighter sm:text-8xl">NK</span>
            <span className="absolute -bottom-4 rounded-full border border-emerald-400/20 bg-slate-900 px-5 py-2 text-xs font-semibold tracking-wide text-emerald-300">
              BUILDING · AUTOMATING · LEARNING
            </span>
          </div>
          <p className="mt-10 text-sm text-slate-500">{profile.location}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">A little about me</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Engineering reliable<br /><span className="gradient-text">cloud experiences.</span></h2>
          <p className="mt-7 text-lg leading-8 text-slate-300">
            I&apos;m a Cloud &amp; DevOps Engineer with 6 years of experience working across AWS, containerization, Kubernetes, Infrastructure as Code and CI/CD automation.
          </p>
          <p className="mt-4 leading-8 text-slate-400">
            My focus is on making infrastructure repeatable, deployments dependable and security checks a natural part of the delivery lifecycle. I also enjoy explaining practical DevOps concepts through clear, hands-on examples.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <div key={area.number} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-blue-400/40 hover:bg-blue-500/[0.05]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-blue-300">{area.number}</span>
                  <h3 className="font-semibold text-white">{area.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">{area.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}