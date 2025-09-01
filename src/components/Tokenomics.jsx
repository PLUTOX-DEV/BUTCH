import React from 'react'
import { motion } from 'framer-motion'

const Item = ({ title, desc }) => (
  <motion.div
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 20 }}
    viewport={{ once: true }}
    transition={{ type: 'spring', stiffness: 80, damping: 14 }}
    className="glass rounded-3xl p-6"
  >
    <h4 className="font-bold text-white">{title}</h4>
    <p className="mt-2 text-zinc-300 text-sm">{desc}</p>
  </motion.div>
)

export const Tokenomics = () => {
  return (
    <section id="tokenomics" className="mx-auto max-w-7xl px-4 py-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold">Tokenomics</h2>
        <p className="text-zinc-300 mt-2">Total Supply: <span className="font-semibold">420,000,000,000 $BUTCH</span></p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Item title="Community Rewards" desc="Wide distribution, missions and airdrops for early apes." />
        <Item title="NFT Integration" desc="4,200 Sasquatch NFTs tie into utility and vibes." />
        <Item title="Team & Development" desc="Sensible allocation with long-term growth in mind." />
        <Item title="Solana Chain" desc="Blazing-fast, low fees, massive fun." />
        <Item title="Fair Launch" desc="Community-first rollout. DYOR, stay safe." />
        <Item title="Meme Fuel" desc="Budget for contests, creators, and viral stunts." />
      </div>
    </section>
  )
}
