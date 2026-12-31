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
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flow-boat.mp4',
    posterSrc: '/reels/posters/flow-boat.jpg',
    sentSummary: 'Multi-angle wake boat shots + marina pricing',
    deliveredSummary: '3-clip action edit, warm golden-hour color grade, clean $399/mo offer card, coastal groove audio, 9:16 + 4:5 exports',
    editorNotes:
      'Opens on crisp carving wake spray, glides past open bow seating and wake tower, and lands on a clean sunset pullback with a clear $399/mo offer and Book a Water Test CTA.',
  },
  {
    id: 'flow-golf-cart',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Coastal Cart Co.',
    title: 'Custom Lifted 6-Seater LSV — $199/mo',
    hookStyle: 'Street-Legal',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flow-golf-cart.mp4',
    posterSrc: '/reels/posters/flow-golf-cart.jpg',
    sentSummary: 'Multi-angle matte-black 6-seater cart shots + financing terms',
    deliveredSummary: '3-clip coastal showcase, quilted tan leather seat detail, $199/mo offer card, upbeat summer groove, 9:16 + 4:5 exports',
    editorNotes:
      'Combines a palm-lined driveway push-in, close-up diamond-stitched leather interior pan, and a crisp $199/mo offer card built for local showroom leads.',
  },
  {
    id: 'flow-utv',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Ridge Line Moto',
    title: '800 EFI Desert Side-by-Side — $3,500 OFF',
    hookStyle: 'Clearance',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flow-utv.mp4',
    posterSrc: '/reels/posters/flow-utv.jpg',
    sentSummary: 'Multi-angle desert sand-tan UTV shots + factory rebate offer',
    deliveredSummary: '3-clip dune action edit, coilover close-up, $3,500 OFF rebate card, punchy desert groove, 9:16 + 4:5 exports',
    editorNotes:
      'High-energy golden-hour sand carving opens fast, cuts tight into suspension travel, and crests a dune ridge straight into the clean $3,500 OFF rebate lockup.',
  },
  {
    id: 'flow-rv',
    niche: 'rvs',
    nicheLabel: 'RVs & Vans',
    dealer: 'Summit Overland',
    title: 'AWD High-Roof Camper Van — $899/mo',
    hookStyle: 'Just Landed',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flow-rv.mp4',
    posterSrc: '/reels/posters/flow-rv.jpg',
    sentSummary: 'Multi-angle slate-gray AWD camper van shots + floorplan highlights',
    deliveredSummary: '3-clip alpine road-trip cut, open wood kitchenette reveal, $899/mo offer card, warm acoustic groove, 9:16 + 4:5 exports',
    editorNotes:
      'Leads with alpine road motion, reveals the warm wood off-grid cabin through the sliding door, and closes with a calm mountain pullback and Tour This Rig CTA.',
  },
  {
    id: 'flow-tractor',
    niche: 'tractors',
    nicheLabel: 'Tractors',
    dealer: 'Valley Tractor Co.',
    title: '4WD Cab Tractor + Box Blade — $319/mo',
    hookStyle: 'Package Deal',
    packCut: '$75/reel pack cut',
    duration: '12s',
    durationLabel: '0:12',
    videoSrc: '/reels/flow-tractor.mp4',
    posterSrc: '/reels/posters/flow-tractor.jpg',
    sentSummary: 'Multi-angle 4WD utility tractor & box blade shots + 0% APR offer',
    deliveredSummary: '3-clip farmyard showcase, loader & hydraulic detail, $319/mo bundle card, steady country groove, 9:16 + 4:5 exports',
    editorNotes:
      'Grounded morning yard light, crisp loader and rear box blade showcase, and a straight-to-the-point $319/mo package breakdown made for acreage buyers.',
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
