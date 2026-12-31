export type OrderPackageId =
  | 'free-sample'
  | 'single-reel'
  | 'pack-10'
  | 'drop-25';

export interface OrderPackageOption {
  id: OrderPackageId;
  label: string;
  shortLabel: string;
  modalTitle: string;
  modalSub: string;
  submitText: string;
}

export const ORDER_PACKAGES: Record<OrderPackageId, OrderPackageOption> = {
  'free-sample': {
    id: 'free-sample',
    label: 'Free 1-Reel Sample ($0)',
    shortLabel: 'Free 1-Reel Sample',
    modalTitle: 'Send 1 Listing — Free Sample Cut',
    modalSub:
      'Paste one live unit from your website or Facebook page. Our editors will grade, cut, and sound-mix a finished 9:16 sample within 48 hours — zero obligation.',
    submitText: 'Send My Free Sample Request →',
  },
  'single-reel': {
    id: 'single-reel',
    label: 'Single Lot Reel ($95/reel)',
    shortLabel: 'Single Lot Reel ($95)',
    modalTitle: 'Order a Single Lot Reel ($95)',
    modalSub:
      'Pay per reel with zero commitment. Share your listing link below and our producer will send your photo drop link and deliver your 9:16 + 4:5 MP4s in 48 hours.',
    submitText: 'Reserve Single Lot Reel ($95) →',
  },
  'pack-10': {
    id: 'pack-10',
    label: '10-Reel Lot Pack ($75/reel · $750)',
    shortLabel: '10-Reel Lot Pack ($750)',
    modalTitle: 'Book Your 10-Reel Lot Pack ($75/reel)',
    modalSub:
      'Lock in $75/reel ($750 total, save 21%) with a dedicated senior editor and 60-day credit window. Start with your first priority unit below.',
    submitText: 'Book 10-Reel Lot Pack ($750) →',
  },
  'drop-25': {
    id: 'drop-25',
    label: '25-Reel Dealer Drop ($60/reel · $1,500)',
    shortLabel: '25-Reel Dealer Drop ($1,500)',
    modalTitle: 'Book Your 25-Reel Dealer Drop ($60/reel)',
    modalSub:
      'Lock in our best $60/reel rate ($1,500 total, save 37%) with a direct SMS/Slack drop line to your senior editor and unlimited minor price-drop swaps.',
    submitText: 'Book 25-Reel Dealer Drop ($1,500) →',
  },
};

export const ORDER_PACKAGE_LIST: OrderPackageOption[] = [
  ORDER_PACKAGES['free-sample'],
  ORDER_PACKAGES['single-reel'],
  ORDER_PACKAGES['pack-10'],
  ORDER_PACKAGES['drop-25'],
];

export interface PricingTier {
  id: OrderPackageId;
  tag: string;
  title: string;
  amount: string;
  cadence: string;
  subnote: string;
  featured?: boolean;
  buttonText: string;
  buttonVariant: 'outline' | 'cobalt' | 'dark';
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'single-reel',
    tag: 'Pay As You Go',
    title: 'Single Lot Reel',
    amount: '$95',
    cadence: ' / reel',
    subnote: 'Zero commitment · Order 1 unit anytime',
    buttonText: 'Order Single Reel ($95)',
    buttonVariant: 'outline',
    features: [
      '1 custom 15s 9:16 + bonus 4:5 Feed cut',
      '48-hour turnaround from phone photos',
      'Pro color grade, kinetic payment callouts & licensed sound mix',
      '1 round of editor revisions included',
      'Zero contracts — pay only for the reels you want',
    ],
  },
  {
    id: 'pack-10',
    tag: 'Most Popular · Save 21%',
    title: '10-Reel Lot Pack',
    amount: '$75',
    cadence: ' / reel',
    subnote: '$750 pack total · Credits valid for 60 days',
    featured: true,
    buttonText: 'Order 10-Reel Pack ($750) →',
    buttonVariant: 'cobalt',
    features: [
      '10 custom 9:16 + 4:5 reels ($750 pack total)',
      'Credits never expire for 60 days — use as fresh units land',
      'Dedicated senior editor + custom dealership brand kit',
      'Priority 48-hour delivery on new-arrival & payment cuts',
      '1 revision round per reel + Meta safe-zone framing',
    ],
  },
  {
    id: 'drop-25',
    tag: 'High-Turn Lots · Save 37%',
    title: '25-Reel Dealer Drop',
    amount: '$60',
    cadence: ' / reel',
    subnote: '$1,500 total · Built for high-velocity lots',
    buttonText: 'Order 25-Reel Drop ($1,500)',
    buttonVariant: 'dark',
    features: [
      '25 custom 9:16 + 4:5 reels ($1,500 total)',
      'Direct SMS / Slack drop line to your senior editor',
      'Weekly fresh cuts, weekend specials & clearance blasts',
      'Unlimited minor price-drop swaps on active reels',
      'Zero retainer lock-in — reload only when you need more',
    ],
  },
];
