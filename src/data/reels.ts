import type { NicheKey } from './niches';

export interface ReelItem {
  id: string;
  niche: NicheKey;
  nicheLabel: string;
  dealer: string;
  title: string;
  hookStyle: string;
  packCut: string;
  duration: string;
  durationLabel: string;
  videoSrc: string;
  posterSrc: string;
  sentSummary: string;
  deliveredSummary: string;
  editorNotes: string;
}

export const REELS: ReelItem[] = [
  {
    id: 'flagship-golf-cart-lsv',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Coastal Cart Co.',
    title: 'Custom 6-Seater Lifted LSV — $199/MO',
    hookStyle: 'Street-Legal Hook',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flagship-golf-cart-lsv.mp4',
    posterSrc: '/reels/posters/flagship-golf-cart-lsv.jpg',
    sentSummary: '2 daylight showroom & coastal shots + build sheet',
    deliveredSummary: 'Macro LED & leather cuts, rolling $199/MO counter, 60fps grade, custom stereo beat, 9:16 + 4:5 exports',
    editorNotes:
      'Pairs the matte-charcoal driveway build with the palm-lined coastal reveal, moving from tight headlight and quilted-seat macro pans straight into a rolling $199/MO financing card and tap-to-claim CTA.',
  },
  {
    id: 'flagship-utv-desert',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Ridge Line Moto',
    title: 'Sport Turbo Desert Side-by-Side — $3,500 Off',
    hookStyle: 'Clearance Blast',
    packCut: '$60/reel drop cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flagship-utv-desert.mp4',
    posterSrc: '/reels/posters/flagship-utv-desert.jpg',
    sentSummary: '1 desert dune hero shot + aged-unit rebate memo',
    deliveredSummary: 'Suspension & dust-plume macro cuts, dark Obsidian $3,500 Off slate, 60fps grade, bass-driven sound mix, 9:16 + 4:5 exports',
    editorNotes:
      'Built to clear floorplan units fast: punch-in suspension cuts, a bright editorial flash card with beat-reactive bars, and a rolling $3,500 Off factory rebate lockup tuned for thumb-stopping Meta Reels retention.',
  },
  {
    id: 'flagship-utv-trail',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Canyon Powersports',
    title: 'Trail-Ready 4WD Sport UTV — $249/MO',
    hookStyle: '0% APR Financing',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flagship-utv-trail.mp4',
    posterSrc: '/reels/posters/flagship-utv-trail.jpg',
    sentSummary: '1 alpine forest trail shot + 0% financing sheet',
    deliveredSummary: 'LED front & knobby-tire macro cuts, frosted $249/MO card, 60fps color polish, stereo beat mix, 9:16 + 4:5 exports',
    editorNotes:
      'Balances deep pine-forest contrast against warm sunbeams, pairing italic editorial display type with macro LED and traction cuts that funnel trail riders straight into booking a lot test ride.',
  },
];

export type ReelFilterKey = 'all' | 'golf-carts' | 'powersports';

export const REEL_FILTERS: Array<{ key: ReelFilterKey; label: string }> = [
  { key: 'all', label: 'All 3 Flagship Cuts' },
  { key: 'golf-carts', label: 'Golf Carts (1)' },
  { key: 'powersports', label: 'Powersports (2)' },
];

export function getReelById(id: string | null | undefined): ReelItem | undefined {
  if (!id) return undefined;
  return REELS.find((reel) => reel.id === id);
}
