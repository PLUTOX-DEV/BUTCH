import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaGem, FaFire, FaTelegramPlane } from "react-icons/fa";
import { GiMonkey } from "react-icons/gi";
import ApeImg from "/assets/ape.jpg"; // ✅ use relative import if file is in src/assets

// Small reusable tag
const Tag = ({ children }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs sm:text-sm text-zinc-300">
    {children}
  </span>
);

// Meme Marquee Items (mix of images + icons + text)
const marqueeItems = [
  { type: "img", src: ApeImg, alt: "Ape Meme" },
  { type: "icon", value: <FaRocket className="text-pink-400 w-6 h-6" />, label: "HODL" },
  { type: "icon", value: <FaGem className="text-blue-400 w-6 h-6" />, label: "Diamond Hands" },
  { type: "img", src: ApeImg, alt: "Another Ape Meme" },
  { type: "icon", value: <GiMonkey className="text-yellow-400 w-6 h-6" />, label: "Ape Strong" },
  { type: "icon", value: <FaFire className="text-red-500 w-6 h-6" />, label: "Pump It" },
  { type: "icon", value: <FaTelegramPlane className="text-sky-400 w-6 h-6" />, label: "Join Us" },
];

// Marquee Item Renderer
const MarqueeItem = ({ item }) => {
  if (item.type === "img") {
    return (
      <motion.div
        whileHover={{ rotate: 3, scale: 1.05 }}
        className="glass flex items-center justify-center rounded-xl"
      >
        <img
          src={item.src}
          alt={item.alt}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-pink-500/50 shadow-[0_0_10px_rgba(236,72,153,0.6)]"
        />
      </motion.div>
    );
  }
  return (
    <motion.div
      whileHover={{ rotate: -3, scale: 1.05 }}
      className="glass flex flex-col items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-pink-400"
    >
      {item.value}
      <span className="mt-1 text-zinc-300">{item.label}</span>
    </motion.div>
  );
};

export const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient blur */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] sm:h-[32rem] w-[28rem] sm:w-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-pink-500/20 via-fuchsia-500/10 to-blue-400/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 lg:py-28">
        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 12 }}
          className="mx-auto text-center max-w-3xl"
        >
          <motion.h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            animate={{ rotate: [0, -1, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "mirror" }}
          >
            The Ape Meme Coin for the{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-fuchsia-400 to-blue-400 animate-shine bg-[length:400%_100%]">
              Chaos-Loving
            </span>{" "}
            Degens
          </motion.h1>

          <p className="mt-6 text-zinc-300 text-base sm:text-lg">
            Community-first on Solana. Low fees, high vibes, 420B total supply,
            and memes that slap.
          </p>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Tag>Solana ⚡️</Tag>
            <Tag>Community-First</Tag>
            <Tag>420,000,000,000 Supply</Tag>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#tokenomics"
              className="w-full sm:w-auto text-center rounded-2xl px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-semibold shadow-xl-neon transition"
            >
              Explore Tokenomics
            </a>
            <a
              href="https://jup.ag"
              target="_blank"
              className="w-full sm:w-auto text-center rounded-2xl px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/10 transition"
            >
              Buy on Jupiter
            </a>
          </div>
        </motion.div>

        {/* Meme Marquee */}
        <div className="relative mt-12 sm:mt-16 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee gap-4 sm:gap-6 will-change-transform">
            {Array.from({ length: 3 }).map((_, loopIndex) =>
              marqueeItems.map((item, i) => (
                <MarqueeItem key={`${loopIndex}-${i}`} item={item} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
