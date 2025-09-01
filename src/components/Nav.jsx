import React, { useState } from "react";
import { Twitter, Send, Menu, X } from "lucide-react";
import ApeImg from "/assets/ape.jpg"; // 👈 put your image in src/assets/ape.png

export const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* Logo with image */}
        <a
          href="#"
          className="flex items-center gap-2 font-black text-lg tracking-wide"
        >
          <img
            src={ApeImg}
            alt="BUTCH Logo"
            className="w-8 h-8 rounded-full object-cover border border-white/10"
          />
          <span className="text-pink-500">$</span>
          <span className="text-blue-400">BUTCH</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <a href="#tokenomics" className="hover:text-pink-400 transition">
            Tokenomics
          </a>
          <a href="#roadmap" className="hover:text-pink-400 transition">
            Roadmap
          </a>
          <a href="#contract" className="hover:text-pink-400 transition">
            Contract
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 bg-white/5 hover:bg-white/10 transition"
          >
            <Twitter size={16} /> <span>X/Twitter</span>
          </a>
          <a
            href="https://t.me"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 bg-white/5 hover:bg-white/10 transition"
          >
            <Send size={16} /> <span>Telegram</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-zinc-950/95 backdrop-blur">
          <nav className="flex flex-col px-4 py-3 gap-3 text-sm">
            <a href="#tokenomics" className="hover:text-pink-400 transition">
              Tokenomics
            </a>
            <a href="#roadmap" className="hover:text-pink-400 transition">
              Roadmap
            </a>
            <a href="#contract" className="hover:text-pink-400 transition">
              Contract
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-white/5 hover:bg-white/10 transition"
            >
              <Twitter size={16} /> <span>X/Twitter</span>
            </a>
            <a
              href="https://t.me"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-white/5 hover:bg-white/10 transition"
            >
              <Send size={16} /> <span>Telegram</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
