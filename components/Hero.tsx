"use client";

import profile from "@/content/profile";
import contact from "@/content/contact";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-5xl"
      >
        <p className="text-blue-500 uppercase tracking-[0.35em] mb-4">
          Cloud infrastructure · Automation · Reliability
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black">
          {profile.name}
        </h1>

        <div className="mt-6 text-2xl md:text-3xl text-blue-400 font-semibold">
          <TypeAnimation
            sequence={[
              profile.title,
              2000,
              "AWS & Cloud Infrastructure",
              2000,
              "Docker & Kubernetes",
              2000,
              "Terraform & Infrastructure as Code",
              2000,
              "CI/CD & DevSecOps",
              2000,
            ]}
            wrapper="span"
            repeat={Infinity}
          />
        </div>

        <p className="mt-8 text-gray-300 text-lg max-w-3xl mx-auto leading-8">
          {profile.summary}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-xl font-bold transition">
            Explore Projects
          </a>
          <a href="#contact" className="border border-gray-600 hover:border-blue-500 hover:text-blue-400 px-7 py-4 rounded-xl transition">
            Contact Me
          </a>
          <a href={contact.resume} download className="bg-white text-black px-7 py-4 rounded-xl font-semibold hover:bg-gray-200 transition">
            Download Resume
          </a>
        </div>

        <div className="flex justify-center gap-8 mt-12 text-3xl text-gray-400">
          <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <FaGithub className="hover:text-white transition" />
          </a>
          {contact.linkedin && (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <FaLinkedin className="hover:text-blue-500 transition" />
            </a>
          )}
          <a href={`mailto:${contact.email}`} aria-label="Send email">
            <FaEnvelope className="hover:text-red-500 transition" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}