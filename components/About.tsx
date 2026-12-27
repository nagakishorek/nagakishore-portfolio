"use client";

import { motion } from "framer-motion";
import profile from "@/content/profile";

const highlights = [
  { value: "6 Years", label: "Cloud & DevOps Experience" },
  { value: "AWS", label: "Cloud Infrastructure" },
  { value: "Terraform", label: "Infrastructure as Code" },
  { value: "CI/CD", label: "Build & Deployment Automation" },
];

export default function About() {
  return (
    <section id="about" className="bg-[#0d1117] text-white flex items-center px-6 py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-blue-500 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-6xl md:text-7xl font-bold shadow-2xl shadow-blue-900/30">
            {profile.name.split(" ").map((word) => word[0]).join("")}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-blue-400 uppercase tracking-[0.25em] text-sm mb-3">A little about me</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-gray-300 leading-8 text-lg">
            I am a Cloud & DevOps Engineer with 6 years of experience working across AWS, containerization, Kubernetes, Infrastructure as Code and CI/CD automation. I focus on creating repeatable infrastructure, improving delivery workflows and integrating security checks into the software delivery lifecycle.
          </p>
          <p className="text-gray-400 leading-7 mt-4">
            I also enjoy breaking down practical DevOps concepts and sharing what I learn through hands-on examples.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-9">
            {highlights.map((item) => (
              <div key={item.label} className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
                <h3 className="text-blue-400 text-2xl md:text-3xl font-bold">{item.value}</h3>
                <p className="text-gray-400 text-sm mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}