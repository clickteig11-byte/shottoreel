# ShotToReel (`ShotToReel.com`)

Boutique light-mode Electric Cobalt (`#1D5BFF`) marketing site, 10-reel interactive screening room, and per-reel creative studio showcase for **ShotToReel** — turning raw dealership phone photos into hand-cut, color-graded, sound-mixed `9:16` Meta and Reels video ads in 48 hours, starting at `$60/reel` with zero monthly contracts.

Built with **React 19 + TypeScript + Vite 6**.

## Highlights

- **Woven Monumental Layered Hero**: Edge-to-edge solid and hollow-outline display typography (`RAW PHOTOS / INTO REELS.`) woven across three live looping `9:16` video ad frames (`boat-wake-payment`, `golf-cart-lifted-lsv`, `rv-overland-arrival`) with studio spec chips (`01 / 9:16 REELS`, `48HR TURNAROUND`, `SOUND + COLOR`). Clicking any hero frame launches that cut in the full-screen screening lightbox.
- **10-Reel Interactive Screening Room (`#work`)**: Niche-filterable vertical `9:16` screening grid (`All 10 Cuts`, `Boats`, `Golf Carts`, `Powersports`, `RVs & Vans`, `Tractors`) with hover playback, full-screen Lightbox player with audio unmute toggle, timeline scrubber, keyboard navigation, and per-reel editor breakdown notes.
- **Raw Lot Photo → Finished Cut Previewer (`#studio`)**: Interactive dealership creative brief previewer with a live **"Finished Reel Preview" vs. "Raw Lot Photo Sent"** toggle, real-time dealership/payment/unit customization, and multi-niche URL routing (`/boats`, `/golf-carts`, `/powersports`, `/rvs`, `/tractors` or `?niche=...`).
- **Studio Craft & Process (`#process`)**: Three-step production workflow plus a 6-item deliverable checklist covering color grading, kinetic payment callouts, licensed sound design, Reels safe-zone framing, bonus `4:5` Feed cuts, and included revisions.
- **Transparent Per-Reel Pricing & Volume ROI Calculator (`#pricing` / `#roi`)**: Three pay-per-reel tiers (`$95/reel` Single Lot Reel, `$75/reel` 10-Reel Lot Pack, `$60/reel` 25-Reel Dealer Drop), a Free 1-Unit Sample offer, and an interactive reel-volume & dealer-gross-profit calculator.
- **Dealership FAQ & Studio Order Modal**: Six dealership-focused FAQs and a pre-selected studio order request modal.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying

Ready to deploy directly to Vercel (includes [`vercel.json`](./vercel.json) SPA rewrites so clean niche routes like `/boats` and `/golf-carts` resolve directly).
