"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import contact from "@/content/contact";
import profile from "@/content/profile";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus("Message sent successfully!");
      form.current.reset();
    } catch {
      setStatus("Message could not be sent. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-blue-400 uppercase tracking-[0.25em] text-sm text-center mb-4">Get in touch</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5">Contact Me</h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-14 leading-7">
          Have a question, a DevOps opportunity, or want to discuss cloud and automation? Feel free to reach out.
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-bold mb-8">Let&apos;s Connect</h3>
            <p className="text-gray-400 mb-10 leading-8">{profile.summary}</p>

            <div className="space-y-6">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 hover:text-blue-400 transition">
                <FaEnvelope className="text-blue-500 text-2xl" />
                <span>{contact.email}</span>
              </a>
              <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="flex items-center gap-4 hover:text-blue-400 transition">
                <FaPhone className="text-blue-500 text-2xl" />
                <span>{contact.phone}</span>
              </a>
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-500 text-2xl" />
                <span>{contact.location}</span>
              </div>
            </div>

            <div className="flex gap-6 mt-10 text-4xl">
              <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-blue-500 transition">
                <FaGithub />
              </a>
              {contact.linkedin && (
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-blue-500 transition">
                  <FaLinkedin />
                </a>
              )}
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input type="text" name="name" required placeholder="Your Name" autoComplete="name" className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500" />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input type="email" name="email" required placeholder="Your Email" autoComplete="email" className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500" />
            </label>
            <label className="block">
              <span className="sr-only">Your message</span>
              <textarea rows={6} name="message" required placeholder="Your Message" className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500" />
            </label>
            <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition disabled:opacity-50">
              {loading ? "Sending..." : "Send Message"}
            </button>
            {status && <p role="status" aria-live="polite" className="text-blue-300 font-semibold">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}