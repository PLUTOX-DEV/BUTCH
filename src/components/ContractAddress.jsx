import React, { useState } from "react";
import { Copy, CheckCircle2, Shield, Info } from "lucide-react";
import { motion } from "framer-motion";

const CONTRACT =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  "So11111111111111111111111111111111111111112"; // placeholder

export const ContractAddress = () => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="contract" className="mx-auto max-w-7xl px-4 py-20">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          Contract Address
        </h2>
        <p className="text-zinc-300 mt-2">
          Always verify from official channels before trading.
        </p>
      </div>

      {/* Contract Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        className="glass rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl"
      >
        {/* Address */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Shield className="text-pink-400 shrink-0" />
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-pink-500/40 scrollbar-track-transparent">
            <div className="text-xs uppercase tracking-widest text-zinc-400">
              Solana SPL
            </div>
            <div className="font-mono text-sm sm:text-base break-all whitespace-nowrap">
              {CONTRACT}
            </div>
          </div>
        </div>

        {/* Copy button */}
        <motion.button
          onClick={onCopy}
          aria-label="Copy contract address"
          whileTap={{ scale: 0.9 }}
          animate={copied ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold shadow-xl-neon transition"
        >
          {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
          {copied ? "Copied!" : "Copy"}
        </motion.button>
      </motion.div>

      
    </section>
  );
};
