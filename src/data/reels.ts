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
    id: 'flow-boat',
    niche: 'boats',
    nicheLabel: 'Boats',
    dealer: 'Harborline Marine',
    title: '24ft Surf & Wake Sport Boat — $399/mo',
    hookStyle: 'Lake-Ready',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-boat.mp4',
    posterSrc: '/reels/posters/flow-boat.jpg',
    sentSummary: 'Multi-angle wake boat shots + marina pricing',
    deliveredSummary: 'Fast 9s 3-clip edit, bold $399/mo offer card, punchy wake audio, 9:16 + 4:5 exports',
    editorNotes:
      'Hits straight on wake spray, whips past the bow seating and tower, and snaps to a hard $399/mo offer card with a Book a Water Test CTA.',
  },
  {
    id: 'flow-golf-cart',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Coastal Cart Co.',
    title: 'Custom Lifted 6-Seater LSV — $199/mo',
    hookStyle: 'Street-Legal',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-golf-cart.mp4',
    posterSrc: '/reels/posters/flow-golf-cart.jpg',
    sentSummary: 'Multi-angle matte-black 6-seater cart shots + financing terms',
    deliveredSummary: 'Fast 9s coastal cut, quilted leather detail, bold $199/mo offer card, 9:16 + 4:5 exports',
    editorNotes:
      'Tight palm-lined push-in, quick cut to the diamond-stitched seats, and a blunt $199/mo offer built for local showroom leads.',
  },
  {
    id: 'flow-utv',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Ridge Line Moto',
    title: '800 EFI Desert Side-by-Side — $3,500 OFF',
    hookStyle: 'Clearance',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-utv.mp4',
    posterSrc: '/reels/posters/flow-utv.jpg',
    sentSummary: 'Multi-angle desert sand-tan UTV shots + factory rebate offer',
    deliveredSummary: 'Fast 9s dune cut, coilover hit, bold $3,500 OFF rebate card, 9:16 + 4:5 exports',
    editorNotes:
      'Opens hard on roosting sand, punches into suspension travel, and lands fast on a clean $3,500 OFF rebate card.',
  },
  {
    id: 'flow-rv',
    niche: 'rvs',
    nicheLabel: 'RVs & Vans',
    dealer: 'Summit Overland',
    title: 'AWD High-Roof Camper Van — $899/mo',
    hookStyle: 'Just Landed',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-rv.mp4',
    posterSrc: '/reels/posters/flow-rv.jpg',
    sentSummary: 'Multi-angle slate-gray AWD camper van shots + floorplan highlights',
    deliveredSummary: 'Fast 9s alpine cut, wood kitchenette reveal, bold $899/mo offer card, 9:16 + 4:5 exports',
    editorNotes:
      'Starts on highway motion, snaps through the sliding door to the wood cabin, and closes on $899/mo with a Tour This Rig CTA.',
  },
  {
    id: 'flow-tractor',
    niche: 'tractors',
    nicheLabel: 'Tractors',
    dealer: 'Valley Tractor Co.',
    title: '4WD Cab Tractor + Box Blade — $319/mo',
    hookStyle: 'Package Deal',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-tractor.mp4',
    posterSrc: '/reels/posters/flow-tractor.jpg',
    sentSummary: 'Multi-angle 4WD utility tractor & box blade shots + 0% APR offer',
    deliveredSummary: 'Fast 9s yard cut, loader & box blade detail, bold $319/mo bundle card, 9:16 + 4:5 exports',
    editorNotes:
      'Direct morning yard footage, quick loader and box blade hits, and a straight-up $319/mo package card for acreage buyers.',
  },
];

export type ReelFilterKey = 'all' | NicheKey;

export const REEL_FILTERS: Array<{ key: ReelFilterKey; label: string }> = [
  { key: 'all', label: 'All Reels (5)' },
  { key: 'boats', label: 'Boats (1)' },
  { key: 'golf-carts', label: 'Golf Carts (1)' },
  { key: 'powersports', label: 'UTVs (1)' },
  { key: 'rvs', label: 'RVs & Vans (1)' },
  { key: 'tractors', label: 'Tractors (1)' },
];

export function getReelById(id: string | null | undefined): ReelItem | undefined {
  if (!id) return undefined;
  return REELS.find((reel) => reel.id === id);
}
