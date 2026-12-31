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
    id: 'fun-boat-weekend',
    niche: 'boats',
    nicheLabel: 'Boats',
    dealer: 'Harborline Marine',
    title: '24ft Surf & Wake Sport Boat — $399/mo',
    hookStyle: 'Weekend Plans',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/fun-boat-weekend.mp4',
    posterSrc: '/reels/posters/fun-boat-weekend.jpg',
    sentSummary: 'Daylight sunset wake boat photo + listing details',
    deliveredSummary: 'Warm golden-hour color grade, friendly sticker badges, cream $399/mo price card, upbeat summer groove, 9:16 + 4:5 exports',
    editorNotes:
      'Designed to feel like a real lakeside weekend invite — warm sunset flare, relaxed bouncy pacing, zero stiff corporate clutter, and a big inviting Book a Water Test button.',
  },
  {
    id: 'fun-golf-cart-coastal',
    niche: 'golf-carts',
    dealer: 'Coastal Cart Co.',
    nicheLabel: 'Golf Carts',
    title: 'Custom Lifted 6-Seater LSV — $199/mo',
    hookStyle: 'Street Legal',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/fun-golf-cart-coastal.mp4',
    posterSrc: '/reels/posters/fun-golf-cart-coastal.jpg',
    sentSummary: '2 coastal & driveway golf cart photos + financing info',
    deliveredSummary: 'Sunny coastal color grade, leather seat close-up, rounded $199/mo perk card, upbeat summer soundtrack, 9:16 + 4:5 exports',
    editorNotes:
      'Blends palm-lined street cruising with close-up quilted cognac seating and a clean cream $199/mo offer card built to get neighborhood buyers texting the showroom.',
  },
];

export type ReelFilterKey = 'all' | 'boats' | 'golf-carts';

export const REEL_FILTERS: Array<{ key: ReelFilterKey; label: string }> = [
  { key: 'all', label: 'All Live Reels (2)' },
  { key: 'boats', label: 'Boat Reel (1)' },
  { key: 'golf-carts', label: 'Golf Cart Reel (1)' },
];

export function getReelById(id: string | null | undefined): ReelItem | undefined {
  if (!id) return undefined;
  return REELS.find((reel) => reel.id === id);
}
