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
    id: 'boat-wake-payment',
    niche: 'boats',
    nicheLabel: 'Boats',
    dealer: 'Harborline Marine',
    title: '24ft Surf & Wake — $399/MO',
    hookStyle: 'Payment Hook',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/boat-wake-payment.mp4',
    posterSrc: '/reels/posters/boat-wake-payment.jpg',
    sentSummary: '6 daylight iPhone shots from the slip + stock sheet',
    deliveredSummary: 'Color grade, kinetic payment card, custom sound mix, 9:16 + 4:5 exports',
    editorNotes:
      'Opened on a fast hull-to-tower cut with lifted water contrast so the $399/MO payment locks in before thumb-scroll at 1.4 seconds.',
  },
  {
    id: 'boat-weekend-drop',
    niche: 'boats',
    nicheLabel: 'Boats',
    dealer: 'Bluewater Sport',
    title: '23ft Wake Edition — $4,200 Off',
    hookStyle: 'Weekend Urgency',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/boat-weekend-drop.mp4',
    posterSrc: '/reels/posters/boat-weekend-drop.jpg',
    sentSummary: '6 lot & cockpit phone photos + weekend markdown memo',
    deliveredSummary: 'Warm golden-hour grade, rebate flash typography, percussive soundbed, 9:16 + 4:5 exports',
    editorNotes:
      'Paced specifically for Friday-to-Sunday Meta geo-targeting: crisp $4,200 Off price drop reveal paired with clean safe-zone CTA framing.',
  },
  {
    id: 'golf-cart-lifted-lsv',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Coastal Cart Co.',
    title: 'Matte-Black 6-Seater — $199/MO',
    hookStyle: 'Street-Legal Hook',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/golf-cart-lifted-lsv.mp4',
    posterSrc: '/reels/posters/golf-cart-lifted-lsv.jpg',
    sentSummary: '6 showroom & driveway phone photos + build sheet',
    deliveredSummary: 'Matte finish contrast polish, kinetic payment card, upbeat sound mix, 9:16 + 4:5 exports',
    editorNotes:
      'Balanced deep satin-black paint shadows against quilted tan seating while highlighting lithium range and street-legal readiness in clean mobile typography.',
  },
  {
    id: 'golf-cart-custom-build',
    niche: 'golf-carts',
    nicheLabel: 'Golf Carts',
    dealer: 'Palm Bay Carts',
    title: 'Custom Lifted LSV — $0 Down',
    hookStyle: 'Showroom Spotlight',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/golf-cart-custom-build.mp4',
    posterSrc: '/reels/posters/golf-cart-custom-build.jpg',
    sentSummary: '6 iPhone walkaround angles + financing promo',
    deliveredSummary: 'Color-balanced showroom grade, $0 Down offer slate, crisp SFX risers, 9:16 + 4:5 exports',
    editorNotes:
      'Built to turn neighborhood scrollers into showroom walk-ins with snappy wheel, LED kit, and dash detail cuts leading straight into the $0 Down hook.',
  },
  {
    id: 'utv-floorplan-clearance',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Ridge Line Moto',
    title: '800 EFI Side-by-Side — $3,500 Off',
    hookStyle: 'Clearance Blast',
    packCut: '$60/reel drop cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/utv-floorplan-clearance.mp4',
    posterSrc: '/reels/posters/utv-floorplan-clearance.jpg',
    sentSummary: '6 concrete-lot phone photos + aged-unit rebate sheet',
    deliveredSummary: 'High-contrast dust & sky grade, clearance badge motion, punchy drum mix, 9:16 + 4:5 exports',
    editorNotes:
      'Engineered to move aged floorplan inventory quickly: hard-hitting beat hits sync directly with the $3,500 Off factory rebate callout.',
  },
  {
    id: 'utv-weekend-trail',
    niche: 'powersports',
    nicheLabel: 'Powersports',
    dealer: 'Canyon Powersports',
    title: '4WD Sport UTV — $249/MO',
    hookStyle: '0% Financing',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/utv-weekend-trail.mp4',
    posterSrc: '/reels/posters/utv-weekend-trail.jpg',
    sentSummary: '6 daylight lot photos + monthly financing terms',
    deliveredSummary: 'Crisp shadow lift, kinetic payment & 4WD spec card, custom SFX mix, 9:16 + 4:5 exports',
    editorNotes:
      'Kept key suspension and roll-cage shots clean while anchoring the buyer eye on the $249/MO financing badge inside Instagram Reels safe margins.',
  },
  {
    id: 'rv-overland-arrival',
    niche: 'rvs',
    nicheLabel: 'RVs & Vans',
    dealer: 'Summit Overland',
    title: 'AWD High-Roof Camper Van',
    hookStyle: 'New Arrival',
    packCut: '$95 single cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/rv-overland-arrival.mp4',
    posterSrc: '/reels/posters/rv-overland-arrival.jpg',
    sentSummary: '6 exterior & cabin iPhone shots right off transport',
    deliveredSummary: 'Editorial outdoor color grade, feature callouts, atmospheric soundbed, 9:16 + 4:5 exports',
    editorNotes:
      'Replaced a 3-minute shaky lot walkaround with a tight 10-second arrival cut spotlighting off-grid solar, AWD stance, and cabin layout.',
  },
  {
    id: 'rv-weekend-escape',
    niche: 'rvs',
    nicheLabel: 'RVs & Vans',
    dealer: 'Timberline Coach',
    title: '4-Season Overland Rig — $689/MO',
    hookStyle: 'Lifestyle Hook',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/rv-weekend-escape.mp4',
    posterSrc: '/reels/posters/rv-weekend-escape.jpg',
    sentSummary: '6 lot & interior phone shots + 4-season spec notes',
    deliveredSummary: 'Warm alpine color treatment, payment overlay card, cinematic mix, 9:16 + 4:5 exports',
    editorNotes:
      'Paired calm editorial pacing with a high-contrast $689/MO payment lockup so high-ticket coach shoppers stop scrolling and request a private tour.',
  },
  {
    id: 'tractor-package-deal',
    niche: 'tractors',
    nicheLabel: 'Tractors',
    dealer: 'Valley Tractor Co.',
    title: '4WD Tractor + Trailer — $319/MO',
    hookStyle: '0% APR Package',
    packCut: '$75/reel pack cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/tractor-package-deal.mp4',
    posterSrc: '/reels/posters/tractor-package-deal.jpg',
    sentSummary: '6 gravel-yard iPhone shots + bundle pricing sheet',
    deliveredSummary: 'Bold paint saturation grade, implement checklist card, grounded sound mix, 9:16 + 4:5 exports',
    editorNotes:
      'Structured specifically for acreage buyers on Facebook Feeds & Reels: loader, box blade, and 18ft trailer stack cleanly under one $319/MO bundle.',
  },
  {
    id: 'tractor-acreage-pro',
    niche: 'tractors',
    nicheLabel: 'Tractors',
    dealer: 'Heartland Equip.',
    title: '4WD Loader + Cutter — $2,500 Back',
    hookStyle: 'Spring Drop',
    packCut: '$60/reel drop cut',
    duration: '10s',
    durationLabel: '0:10',
    videoSrc: '/reels/tractor-acreage-pro.mp4',
    posterSrc: '/reels/posters/tractor-acreage-pro.jpg',
    sentSummary: '6 yard phone shots + seasonal cash-back offer',
    deliveredSummary: 'Daylight exposure balance, cash-back headline reveal, crisp percussion bed, 9:16 + 4:5 exports',
    editorNotes:
      'Designed for seasonal equipment rushes: immediate $2,500 Back headline followed by clean implement closeups and one-tap quote callout.',
  },
];

export type ReelFilterKey = 'all' | NicheKey;

export const REEL_FILTERS: Array<{ key: ReelFilterKey; label: string }> = [
  { key: 'all', label: 'All 10 Cuts' },
  { key: 'boats', label: 'Boats (2)' },
  { key: 'golf-carts', label: 'Golf Carts (2)' },
  { key: 'powersports', label: 'Powersports (2)' },
  { key: 'rvs', label: 'RVs & Vans (2)' },
  { key: 'tractors', label: 'Tractors (2)' },
];

export function getReelById(id: string | null | undefined): ReelItem | undefined {
  if (!id) return undefined;
  return REELS.find((reel) => reel.id === id);
}
