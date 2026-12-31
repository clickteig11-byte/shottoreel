import boatImg from '../assets/boat.jpg';
import golfCartImg from '../assets/golf-cart.jpg';
import utvImg from '../assets/utv.jpg';
import rvImg from '../assets/rv.jpg';
import tractorImg from '../assets/tractor.jpg';

export type NicheKey = 'golf-carts' | 'boats' | 'powersports' | 'rvs' | 'tractors';

export interface NicheConfig {
  key: NicheKey;
  tabLabel: string;
  chipLabel: string;
  label: string;
  route: string;
  img: string;
  imgAlt: string;
  imgPosition?: string;
  rawFileName: string;
  rawShotMeta: string;
  dealer: string;
  offer: string;
  model: string;
  hookKicker: string;
  hookHeadline: string;
  hookSub: string;
  bullets: string;
  ctaBadge: string;
  ctaText: string;
  heroLead: string;
  selectLabel: string;
}

export const DEFAULT_HERO_LEAD =
  'Send 6 raw lot photos. Our editors cut scroll-stopping 9:16 video ads starting at $60/reel — delivered in 48 hours with zero monthly contracts.';

export const NICHES: Record<NicheKey, NicheConfig> = {
  'golf-carts': {
    key: 'golf-carts',
    tabLabel: 'Golf Carts / LSV',
    chipLabel: 'GOLF CARTS',
    label: 'GOLF CARTS',
    route: '/golf-carts',
    img: golfCartImg,
    imgAlt: 'Custom lifted matte-black golf cart vertical video ad preview',
    imgPosition: 'center center',
    rawFileName: 'IMG_4812.HEIC',
    rawShotMeta: 'iPhone 15 Pro · Showroom Lot · Ungraded',
    dealer: 'COASTAL CART CO.',
    offer: '$199/MO',
    model: '2027 Matte-Black 6-Seater LSV',
    hookKicker: 'IN STOCK TODAY',
    hookHeadline: 'Lifted. Lithium. Street-Legal.',
    hookSub: 'Ready for weekend driveway delivery — zero build wait.',
    bullets: 'LITHIUM BATTERY · QUILTED TAN SEATS · LED KIT',
    ctaBadge: 'STREET-LEGAL BUILD',
    ctaText: 'Claim This Cart',
    heroLead:
      'Custom golf cart dealers: send 6 showroom phone photos. Our editors cut street-legal 9:16 video ads starting at $60/reel — delivered in 48 hours with zero contracts.',
    selectLabel: 'Custom Golf Carts & LSVs',
  },
  boats: {
    key: 'boats',
    tabLabel: 'Marine / Boats',
    chipLabel: 'BOATS',
    label: 'MARINE',
    route: '/boats',
    img: boatImg,
    imgAlt: 'Wake sport boat vertical video ad preview',
    imgPosition: 'center center',
    rawFileName: 'IMG_6094.HEIC',
    rawShotMeta: 'iPhone 15 Pro · Marina Slip · Ungraded',
    dealer: 'HARBORLINE MARINE',
    offer: '$399/MO',
    model: '24ft Surf & Wake Sport Boat',
    hookKicker: 'LAKE-READY UNIT',
    hookHeadline: 'Own the water before Friday.',
    hookSub: 'Fresh trade-in pricing with same-week water test booking.',
    bullets: 'WAKE TOWER · BIMINI TOP · TRAILER INCLUDED',
    ctaBadge: 'NEW ARRIVAL',
    ctaText: 'Book Water Test',
    heroLead:
      'Marine & boat dealers: turn raw slip or lot photos into color-graded 9:16 video ads starting at $60/reel — cut by senior editors in 48 hours.',
    selectLabel: 'Boats & Marine',
  },
  powersports: {
    key: 'powersports',
    tabLabel: 'Powersports / UTV',
    chipLabel: 'POWERSPORTS',
    label: 'POWERSPORTS',
    route: '/powersports',
    img: utvImg,
    imgAlt: 'Desert side-by-side UTV vertical video ad preview',
    imgPosition: 'center 55%',
    rawFileName: 'IMG_7320.HEIC',
    rawShotMeta: 'iPhone 14 Pro · Lot Concrete · Ungraded',
    dealer: 'RIDGE LINE MOTO',
    offer: '$3,500 OFF',
    model: '800 EFI Desert Side-by-Side',
    hookKicker: 'FLOORPLAN CLEARANCE',
    hookHeadline: 'Move aged stock before interest eats it.',
    hookSub: 'Factory rebates and monthly payments front and center.',
    bullets: '4WD LOCK · ROLL CAGE · READY FOR DUNES',
    ctaBadge: 'REBATE EXPIRES SOON',
    ctaText: 'Lock This Rebate',
    heroLead:
      'Powersports & UTV dealers: clear leftover floorplan units faster with hand-cut rebate Reels starting at $60/reel — delivered in 48 hours with zero retainers.',
    selectLabel: 'Powersports / UTVs / ATVs',
  },
  rvs: {
    key: 'rvs',
    tabLabel: 'RVs & Camper Vans',
    chipLabel: 'RVS',
    label: 'RVS & VANS',
    route: '/rvs',
    img: rvImg,
    imgAlt: 'Overland camper van vertical video ad preview',
    imgPosition: 'center center',
    rawFileName: 'IMG_5518.HEIC',
    rawShotMeta: 'iPhone 15 Pro · Lot Walkup · Ungraded',
    dealer: 'SUMMIT OVERLAND',
    offer: 'NEW ARRIVAL',
    model: 'AWD High-Roof Camper Van',
    hookKicker: 'SLEEPS 4 · OFF-GRID',
    hookHeadline: 'Skip the 3-minute shaky walkaround.',
    hookSub: 'Crisp 15-second floorplan & payment Reels buyers actually finish.',
    bullets: 'SOLAR + LITHIUM · ROOF AWNING · AWD TURBO',
    ctaBadge: 'JUST LANDED',
    ctaText: 'Tour This Rig',
    heroLead:
      'RV & camper van dealers: send 6 lot photos and get crisp floorplan & payment Reels starting at $60/reel — graded and sound-mixed in 48 hours.',
    selectLabel: 'RVs & Camper Vans',
  },
  tractors: {
    key: 'tractors',
    tabLabel: 'Tractor Packages',
    chipLabel: 'TRACTORS',
    label: 'TRACTORS',
    route: '/tractors',
    img: tractorImg,
    imgAlt: '4WD utility tractor package vertical video ad preview',
    imgPosition: 'center 82%',
    rawFileName: 'IMG_8105.HEIC',
    rawShotMeta: 'iPhone 15 · Yard Gravel · Ungraded',
    dealer: 'VALLEY TRACTOR CO.',
    offer: '$319/MO',
    model: '4WD Utility Tractor Package',
    hookKicker: '0% APR FOR 84 MOS',
    hookHeadline: 'Everything on one trailer. One payment.',
    hookSub: 'Show package specs clearly on Facebook & Reels feeds.',
    bullets: 'FRONT LOADER · BOX BLADE · 18FT TRAILER',
    ctaBadge: 'PACKAGE DEAL',
    ctaText: 'Check Package Price',
    heroLead:
      'Compact tractor & equipment dealers: turn yard photos into clear payment-breakdown Reels starting at $60/reel — delivered in 48 hours with zero contracts.',
    selectLabel: 'Compact Tractors & Equipment',
  },
};

export const NICHE_ORDER: NicheKey[] = [
  'golf-carts',
  'boats',
  'powersports',
  'rvs',
  'tractors',
];

export const HERO_CHIP_ORDER: NicheKey[] = [
  'boats',
  'golf-carts',
  'powersports',
  'rvs',
  'tractors',
];

export interface HeroCardConfig {
  position: 'left' | 'center' | 'right';
  reelId: string;
  niche: NicheKey;
  label: string;
  price: string;
  unit: string;
  scrubPct: number;
  ariaLabel: string;
}

export const HERO_CARDS: HeroCardConfig[] = [
  {
    position: 'left',
    reelId: 'flagship-utv-desert',
    niche: 'powersports',
    label: 'POWERSPORTS',
    price: '$3,500 OFF',
    unit: 'Sport Turbo Desert UTV',
    scrubPct: 62,
    ariaLabel: 'Watch Ridge Line Moto Sport Turbo Desert UTV reel with sound',
  },
  {
    position: 'center',
    reelId: 'flagship-golf-cart-lsv',
    niche: 'golf-carts',
    label: 'GOLF CARTS',
    price: '$199/MO',
    unit: 'Custom 6-Seater Lifted LSV',
    scrubPct: 48,
    ariaLabel: 'Watch Coastal Cart Co. Custom 6-Seater Lifted LSV reel with sound',
  },
  {
    position: 'right',
    reelId: 'flagship-utv-trail',
    niche: 'powersports',
    label: 'TRAIL UTV',
    price: '$249/MO',
    unit: 'Trail-Ready 4WD Sport UTV',
    scrubPct: 78,
    ariaLabel: 'Watch Canyon Powersports Trail-Ready 4WD Sport UTV reel with sound',
  },
];

export function isNicheKey(value: string | null | undefined): value is NicheKey {
  return Boolean(value && value in NICHES);
}
