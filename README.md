# $BUTCH Meme Site (React + Tailwind + Framer Motion)

A fast meme-coin landing site scaffold with spicy animations.

## 🚀 Quick Start

```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev

# 3) Build for production
npm run build
npm run preview
```

## 🧩 Tech
- React + Vite
- TailwindCSS
- Framer Motion
- Lucide React Icons

## 🔐 Contract Address
Set your real address via env:

```
echo "VITE_CONTRACT_ADDRESS=YourActualSolanaAddressHere" > .env
```

## 🧱 Sections
- Hero with animated marquee and CTA
- Tokenomics
- Roadmap
- Contract Address (copy-to-clipboard)
- Footer + disclaimers

## 🎨 Tailwind
Global utilities live in `src/styles.css`. Customize Tailwind in `tailwind.config.js`.

## 📁 Structure
```
src/
  App.jsx
  main.jsx
  styles.css
  components/
    Hero.jsx
    Nav.jsx
    Tokenomics.jsx
    Roadmap.jsx
    ContractAddress.jsx
    Footer.jsx
```

## 🔗 DEX Links
Update the "Buy" button links in `Hero.jsx` to your preferred DEX (e.g. Jupiter, Raydium).

## 🐒 Notes
- Replace placeholder texts and add real images/memes to `src/assets`.
- Keep your community links updated in `Nav.jsx`.
- DYOR and stay safe.
