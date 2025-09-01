import React from 'react'
import { Hero } from './components/Hero'
import { Tokenomics } from './components/Tokenomics'
import { Roadmap } from './components/Roadmap'
import { ContractAddress } from './components/ContractAddress'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 bg-grid scroll-smooth">
      <Nav />
      <Hero />
      <Tokenomics />
      <Roadmap />
      <ContractAddress />
      <Footer />
    </div>
  )
}
