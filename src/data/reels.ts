import type { NicheKey } from './niches';

export interface ReelItem {
  id: string;
  niche: NicheKey;
  nicheLabel: string;
  dealer: string;
  title: string;
  hookStyle: string;
  nextConcept: string;
  packCut: string;
  duration: string;
  durationLabel: string;
  videoSrc: string;
  posterSrc: string;
  sentSummary: string;
  deliveredSummary: string;
  soundCue: string;
  beatBreakdown: string;
  editorNotes: string;
}

export const REELS: ReelItem[] = [
  {
    id: 'flow-boat',
    niche: 'boats',
    nicheLabel: 'Boats',
    dealer: 'Harborline Marine',
    title: '24ft Surf & Wake Sport Boat — $399/mo',
    hookStyle: 'Beat Match-Cut',
    nextConcept: 'Try with POV Joke hook',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-boat.mp4',
    posterSrc: '/reels/posters/flow-boat.jpg',
    sentSummary: 'Multi-angle wake boat shots + marina pricing',
    deliveredSummary: 'Fast 9s 3-clip edit, $399/mo payoff card, wake audio mix, 9:16 + 4:5 exports',
    soundCue: 'Real wake-spray bed (-24 dB) + sub hit on tower reveal + cleared groove',
    beatBreakdown: '0-2s wake motion · 2-6s bow + tower cuts · 6-9s $399/mo water-test card',
    editorNotes:
      'Opens straight on moving water — zero slow logo fade. Next cut swaps the generic headline for a deadpan "just looking at boat slips" joke so buyers actually tag their spouse.',
  },
  {
    id: 'flow-golf-cart',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Coastal Cart Co.',
    title: 'Custom Lifted 6-Seater LSV — $199/mo',
    hookStyle: 'POV Caption',
    nextConcept: 'Try with Receipt Drop',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-golf-cart.mp4',
    posterSrc: '/reels/posters/flow-golf-cart.jpg',
    sentSummary: 'Multi-angle matte-black 6-seater cart shots + financing terms',
    deliveredSummary: 'Fast 9s coastal cut, quilted leather detail, $199/mo payoff card, 9:16 + 4:5 exports',
    soundCue: 'Soft pop on hook drop + palm breeze bed + crisp shutter snap on seat close-up',
    beatBreakdown: '0-2s coastal push-in · 2-6s diamond-stitch seat macro · 6-9s $199/mo card',
    editorNotes:
      'Golf cart buyers love a wink. Putting the quilted leather front and center lets the joke ("mailbox run does not need this") carry the reel straight to the $199/mo payment.',
  },
  {
    id: 'flow-utv',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Ridge Line Moto',
    title: '800 EFI Desert Side-by-Side — $3,500 OFF',
    hookStyle: 'Straight-Talk',
    nextConcept: 'Try with Spec Card',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-utv.mp4',
    posterSrc: '/reels/posters/flow-utv.jpg',
    sentSummary: 'Multi-angle desert sand-tan UTV shots + factory rebate offer',
    deliveredSummary: 'Fast 9s dune cut, coilover hit, $3,500 OFF rebate card, 9:16 + 4:5 exports',
    soundCue: 'Throttle gravel bed + whip whoosh on suspension cut + stamp thud on rebate',
    beatBreakdown: '0-2s sand roost · 2-6s shock + cage hits · 6-9s -$3,500 clearance stamp',
    editorNotes:
      'Dune dust stops thumbs faster than any spec chart. Keeping the rebate off frame 1 builds tension so the $3,500 OFF drop hits like a punchline instead of a coupon.',
  },
  {
    id: 'flow-rv',
    niche: 'rvs',
    nicheLabel: 'RVs & Vans',
    dealer: 'Summit Overland',
    title: 'AWD High-Roof Camper Van — $899/mo',
    hookStyle: 'Thermal Receipt',
    nextConcept: 'Try with POV Caption',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-rv.mp4',
    posterSrc: '/reels/posters/flow-rv.jpg',
    sentSummary: 'Multi-angle slate-gray AWD camper van shots + floorplan highlights',
    deliveredSummary: 'Fast 9s alpine cut, wood kitchenette reveal, $899/mo card, 9:16 + 4:5 exports',
    soundCue: 'Highway wind bed + sliding-door latch foley + register chime on payment',
    beatBreakdown: '0-2s alpine roll · 2-6s sliding door to wood galley · 6-9s $899/mo tour card',
    editorNotes:
      'Nobody watches a 3-minute shaky dealership walkaround anymore. Snap from the outside tires straight into the warm wood galley and let the weekend fantasy do the selling.',
  },
  {
    id: 'flow-tractor',
    niche: 'tractors',
    nicheLabel: 'Tractors',
    dealer: 'Valley Tractor Co.',
    title: '4WD Cab Tractor + Box Blade — $319/mo',
    hookStyle: 'Spec Sheet',
    nextConcept: 'Try with Straight-Talk',
    packCut: '$75/reel pack cut',
    duration: '9s',
    durationLabel: '0:09',
    videoSrc: '/reels/flow-tractor.mp4',
    posterSrc: '/reels/posters/flow-tractor.jpg',
    sentSummary: 'Multi-angle 4WD utility tractor & box blade shots + 0% APR offer',
    deliveredSummary: 'Fast 9s yard cut, loader & box blade detail, $319/mo bundle card, 9:16 + 4:5 exports',
    soundCue: 'Diesel idle hum (-24 dB) + hydraulic latch click + clean bass resolve on 0% APR',
    beatBreakdown: '0-2s morning yard hero · 2-6s loader + box blade checks · 6-9s $319/mo stamp',
    editorNotes:
      'Acreage buyers appreciate dry humor and zero fluff. Pair real loader specs with one blunt line ("does more before 9am than your brother-in-law") and close straight on the bundle payment.',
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
