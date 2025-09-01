import React from 'react'
import { motion } from 'framer-motion'

const Step = ({ when, items }) => (
  <motion.li
    whileInView={{ opacity: 1, x: 0 }}
    initial={{ opacity: 0, x: -20 }}
    viewport={{ once: true }}
    transition={{ type: 'spring', stiffness: 100, damping: 16 }}
    className="glass rounded-3xl p-6"
  >
    <div className="text-sm text-zinc-400">{when}</div>
    <ul className="mt-2 list-disc list-inside space-y-1 text-zinc-200 text-sm">
      {items.map((t, i) => <li key={i}>{t}</li>)}
    </ul>
  </motion.li>
)

export const Roadmap = () => {
  return (
    <section id="roadmap" className="mx-auto max-w-7xl px-4 py-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold">Roadmap</h2>
        <p className="text-zinc-300 mt-2">Short-term milestones to get the tribe roaring.</p>
      </div>
      <ol className="grid md:grid-cols-2 gap-6">
        <Step when="Phase 1 — Launch" items={[
          "Token launch & community channels",
          "Early supporter rewards",
          "Meme contests and shilling waves"
        ]} />
        <Step when="Phase 2 — NFTs" items={[
          "Drop 4,200 Sasquatch NFTs",
          "Integrations & holder perks",
          "Community lore & art events"
        ]} />
        <Step when="Phase 3 — Growth" items={[
          "Partnerships & spaces",
          "DEX/TX promos (Raydium/Jupiter)",
          "Tooling for creators"
        ]} />
        <Step when="Phase 4 — Explore" items={[
          "Future utilities (TBD)",
          "More memes, more reach",
          "Stay nimble, ship fun stuff"
        ]} />
      </ol>
    </section>
  )
}
