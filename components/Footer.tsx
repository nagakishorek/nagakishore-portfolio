import contact from "@/content/contact";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040713] px-6 py-10 text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <a href="#home" className="text-lg font-bold text-white">Naga Kishore<span className="text-blue-400">.</span></a>
          <p className="mt-1 text-xs">Cloud &amp; DevOps Engineer · Bengaluru, India</p>
        </div>
        <p className="text-xs">© {new Date().getFullYear()} Naga Kishore K. Built with care and curiosity.</p>
        <a href={`mailto:${contact.email}`} className="text-sm font-semibold text-blue-300 transition hover:text-cyan-200">Let&apos;s connect ↗</a>
      </div>
    </footer>
  );
}