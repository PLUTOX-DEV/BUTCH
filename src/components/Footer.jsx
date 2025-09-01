import React from 'react'

export const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-10 mt-10">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-zinc-400">
        <p>$BUTCH is a meme coin with community-driven goals. DYOR. This site is for entertainment and community vibes only.</p>
        <p className="mt-2">© {new Date().getFullYear()} $BUTCH Ape Tribe</p>
      </div>
    </footer>
  )
}
