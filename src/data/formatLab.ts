import type { NicheKey } from './niches';

export type EditFormatId =
  | 'pov-caption'
  | 'paper-spec'
  | 'receipt-drop'
  | 'beat-match'
  | 'honest-talk';

export interface EditFormatSpec {
  id: EditFormatId;
  shortLabel: string;
  name: string;
  whyItWorks: string;
  foleyNote: string;
  pacingNote: string;
}

export const EDIT_FORMATS: EditFormatSpec[] = [
  {
    id: 'pov-caption',
    shortLabel: 'POV Joke',
    name: 'Deadpan POV Caption',
    whyItWorks:
      'Reads like a real person posting from the lot, not a brochure. Earns the chuckle before showing a single payment number.',
    foleyNote: 'Soft pop on caption drop + real ambient water/road/yard audio at -24 dB',
    pacingNote: '2.2s hook hold -> 2 fast detail cuts -> payment strip',
  },
  {
    id: 'paper-spec',
    shortLabel: 'Spec Card',
    name: 'Tactile Spec Sheet',
    whyItWorks:
      'Breaks feed blindness with a crisp tilted spec tag stamped over real footage — handmade graphic craft instead of floating neon text.',
    foleyNote: 'Camera shutter freeze + heavy paper slap + rubber stamp thud',
    pacingNote: 'Shutter stop -> 3 beat-synced spec ticks -> cobalt stamp',
  },
  {
    id: 'receipt-drop',
    shortLabel: 'Receipt',
    name: 'Thermal Receipt Drop',
    whyItWorks:
      'Turns boring financing math into a punchline buyers actually read line by line and share with their spouse.',
    foleyNote: 'Thermal printer zip + light click per line + clean chime on total',
    pacingNote: 'Lines print every 0.45s -> bold monthly total holds 2.8s',
  },
  {
    id: 'beat-match',
    shortLabel: 'Match Cut',
    name: 'Beat Match-Cut',
    whyItWorks:
      'Cuts wide motion to tight tactile close-ups right on the downbeat so the 9-second clip feels twice as expensive and loops cleanly.',
    foleyNote: 'Sub-bass hit on chapter swaps + natural engine, wake, or gravel foley',
    pacingNote: '01 Hook -> 02 Proof (1.2s whip cuts) -> 03 Payment lock',
  },
  {
    id: 'honest-talk',
    shortLabel: 'Deadpan',
    name: 'Straight-Talk Honesty',
    whyItWorks:
      'Says the quiet part out loud. Buyers instantly trust a dealership that jokes about itself instead of shouting fake urgency.',
    foleyNote: 'Brief music drop for deadpan pause -> beat kicks back in on offer',
    pacingNote: 'Bold confession -> proof cuts -> plain-spoken rebate stamp',
  },
];

export interface LabHook {
  headline: string;
  kicker: string;
  priceLine: string;
  cta: string;
  boringText: string;
  specTicks: [string, string, string];
  receiptRows: Array<{ label: string; value: string }>;
  matchChapters: [string, string, string];
}

export const LAB_HOOKS: Record<NicheKey, LabHook[]> = {
  boats: [
    {
      headline: 'POV: You told your spouse you were just looking at boat slips.',
      kicker: 'Harborline Marine',
      priceLine: '$399 / mo',
      cta: 'Book a water test',
      boringText: '2027 24FT WAKE BOAT - GREAT CONDITION - CALL US TODAY FOR PRICE',
      specTicks: ['24ft surf hull', 'Tower speakers', 'Trailer included'],
      receiptRows: [
        { label: 'Boat rental every July', value: 'Painful' },
        { label: 'Excuses left to wait', value: '0' },
        { label: 'Saturday crew smiles', value: 'Included' },
      ],
      matchChapters: ['01 WAKE', '02 TOWER', '03 $399'],
    },
    {
      headline: 'Your buddy with the 1998 pontoon is going to act weirdly quiet about this.',
      kicker: 'Clear Lake Drop',
      priceLine: '$399 / mo',
      cta: 'Hold for Friday',
      boringText: 'NEW ARRIVAL MARINE INVENTORY - FINANCING AVAILABLE - DM FOR INFO',
      specTicks: ['Surf tabs dialed', 'Deep bow lounge', 'Ready this week'],
      receiptRows: [
        { label: 'Dockside envy level', value: 'Severe' },
        { label: 'Hours on the hull', value: 'Fresh' },
        { label: 'Trailer hookup', value: 'Ready' },
      ],
      matchChapters: ['01 LAUNCH', '02 SEATING', '03 $399'],
    },
    {
      headline: 'Less time reading Facebook comments. More time throwing a surf wake.',
      kicker: 'Lake-Ready Unit',
      priceLine: '$399 / mo',
      cta: 'See sea-trial slots',
      boringText: 'SURF & WAKE SPORT BOAT - LOW MONTHLY PAYMENTS - VISIT SHOWROOM',
      specTicks: ['Bimini shade top', 'Audio tower pack', 'Same-week pickup'],
      receiptRows: [
        { label: 'Emails answered by 5pm', value: 'None' },
        { label: 'Wake height rating', value: 'Yes' },
        { label: 'Monthly payment', value: '$399' },
      ],
      matchChapters: ['01 SPRAY', '02 DASH', '03 $399'],
    },
  ],
  'golf-carts': [
    {
      headline: 'The mailbox run does not need quilted leather. Get it anyway.',
      kicker: 'Coastal Cart Co.',
      priceLine: '$199 / mo',
      cta: 'Claim this cart',
      boringText: 'CUSTOM 6 SEATER GOLF CART FOR SALE - LITHIUM - MESSAGE FOR PRICING',
      specTicks: ['Street-legal LSV', 'Lithium pack', 'Quilted tan seats'],
      receiptRows: [
        { label: 'Practicality score', value: 'Questionable' },
        { label: 'Neighborhood envy', value: 'Guaranteed' },
        { label: '12-week build wait', value: '$0' },
      ],
      matchChapters: ['01 LIFT', '02 LEATHER', '03 $199'],
    },
    {
      headline: 'Built for iced coffee runs and making the HOA ask polite questions.',
      kicker: 'Street-Legal 6-Seater',
      priceLine: '$199 / mo',
      cta: 'Check driveway delivery',
      boringText: 'LIFTED GOLF CART IN STOCK - LED LIGHTS - CALL DEALERSHIP NOW',
      specTicks: ['Matte-black body', '6 full seats', 'LED street kit'],
      receiptRows: [
        { label: 'Cupholder capacity', value: 'Squad' },
        { label: 'Gas station stops', value: '0' },
        { label: 'Ready to roll', value: 'Today' },
      ],
      matchChapters: ['01 STANCE', '02 COCKPIT', '03 $199'],
    },
    {
      headline: 'Your neighbors bought a plain white cart. Do not make that mistake.',
      kicker: 'One Build Ready',
      priceLine: '$199 / mo',
      cta: 'Hold this build',
      boringText: '2027 LSV GOLF CART - GREAT FINANCING - STOP BY OUR LOT TODAY',
      specTicks: ['All-terrain tires', 'Diamond stitching', 'Full warranty'],
      receiptRows: [
        { label: 'Boring factor', value: '0%' },
        { label: 'Beach-cruise ready', value: '100%' },
        { label: 'Monthly payment', value: '$199' },
      ],
      matchChapters: ['01 TIRES', '02 STITCH', '03 $199'],
    },
  ],
  powersports: [
    {
      headline: 'No, you do not need 4WD lock for errands. You need it for Saturday.',
      kicker: 'Ridge Line Moto',
      priceLine: '$3,500 OFF',
      cta: 'Lock this rebate',
      boringText: '800 EFI SIDE BY SIDE UTV - REBATES AVAILABLE - CALL FOR DETAILS',
      specTicks: ['800 EFI power', '4WD lock', 'Long-travel shocks'],
      receiptRows: [
        { label: 'Dust in your teeth', value: 'Probable' },
        { label: 'Boring weekends left', value: '0' },
        { label: 'Factory rebate', value: '-$3,500' },
      ],
      matchChapters: ['01 ROOST', '02 SHOCKS', '03 -$3.5K'],
    },
    {
      headline: 'Weekend forecast: 100% chance your driveway stays empty.',
      kicker: 'Floorplan Clearance',
      priceLine: '$3,500 OFF',
      cta: 'See rebate terms',
      boringText: 'CLEARANCE SPECIAL ON UTVS - LIMITED TIME OFFER - VISIT US',
      specTicks: ['Desert sand trim', 'Full roll cage', 'Roof light bar'],
      receiptRows: [
        { label: 'Dealer markup', value: '$0' },
        { label: 'Dune readiness', value: '10/10' },
        { label: 'Rebate through Sunday', value: '-$3,500' },
      ],
      matchChapters: ['01 SAND', '02 CAGE', '03 -$3.5K'],
    },
    {
      headline: 'Fresh off the trailer. Suspiciously clean. Please fix that.',
      kicker: 'Ready to Ride',
      priceLine: '$3,500 OFF',
      cta: 'Reserve trail unit',
      boringText: 'SIDE BY SIDE IN STOCK - 4X4 - FINANCING OPTIONS - DM NOW',
      specTicks: ['Beadlock wheels', 'EFI throttle', 'Trailer-ready'],
      receiptRows: [
        { label: 'Time spent on couch', value: 'Canceled' },
        { label: 'Friends asking to drive', value: 'All of them' },
        { label: 'Clearance savings', value: '$3,500' },
      ],
      matchChapters: ['01 LAUNCH', '02 WHEEL', '03 -$3.5K'],
    },
  ],
  rvs: [
    {
      headline: 'Cheaper than a lake house and your neighbors cannot borrow sugar.',
      kicker: 'Summit Overland',
      priceLine: '$899 / mo',
      cta: 'Tour this rig',
      boringText: 'AWD HIGH ROOF CAMPER VAN FOR SALE - SLEEPS 4 - CALL FOR PRICE',
      specTicks: ['AWD turbo', 'Solar + lithium', 'Wood galley cabin'],
      receiptRows: [
        { label: 'Hotel checkout times', value: 'Deleted' },
        { label: 'Mountain coffee view', value: 'Upgraded' },
        { label: 'Off-grid power', value: 'Standard' },
      ],
      matchChapters: ['01 CLIMB', '02 CABIN', '03 $899'],
    },
    {
      headline: 'Skip the 3-minute shaky walkaround. Here is the whole van in 9 seconds.',
      kicker: 'Just Landed',
      priceLine: '$899 / mo',
      cta: 'Book walkthrough',
      boringText: 'OVERLAND VAN INVENTORY - FINANCING AVAILABLE - MESSAGE TODAY',
      specTicks: ['Roof rack + awning', 'All-season build', 'Sleeps up to 4'],
      receiptRows: [
        { label: 'Bad hotel pillows', value: '0' },
        { label: 'Awning shade mode', value: 'Built in' },
        { label: 'Monthly payment', value: '$899' },
      ],
      matchChapters: ['01 RIG', '02 GALLEY', '03 $899'],
    },
    {
      headline: 'Leave Friday at 5:01pm. Do not tell anyone which trailhead.',
      kicker: 'Off-Grid Ready',
      priceLine: '$899 / mo',
      cta: 'See floorplan',
      boringText: 'HIGH ROOF CAMPER VAN - GREAT DEAL - CONTACT SALES TEAM',
      specTicks: ['High-roof standup', 'Lithium battery bank', 'All-wheel drive'],
      receiptRows: [
        { label: 'Cell service needed', value: 'No' },
        { label: 'Weekend range', value: 'Unlimited' },
        { label: 'Down to roll', value: 'Today' },
      ],
      matchChapters: ['01 ROAD', '02 BED', '03 $899'],
    },
  ],
  tractors: [
    {
      headline: 'Does more work before 9am than your brother-in-law all summer.',
      kicker: 'Valley Tractor Co.',
      priceLine: '$319 / mo',
      cta: 'Check package price',
      boringText: '4WD TRACTOR PACKAGE WITH LOADER - 0% APR - CALL FOR QUOTE',
      specTicks: ['4WD cab tractor', 'Front loader', 'Box blade included'],
      receiptRows: [
        { label: 'Back-acre excuses', value: 'Eliminated' },
        { label: 'Saturday chore time', value: '-70%' },
        { label: '84-month APR', value: '0%' },
      ],
      matchChapters: ['01 LOADER', '02 BLADE', '03 $319'],
    },
    {
      headline: 'Everything on one trailer. One payment. Zero shovel blisters.',
      kicker: '0% APR Bundle',
      priceLine: '$319 / mo',
      cta: 'Get yard quote',
      boringText: 'COMPACT UTILITY TRACTOR DEAL - BUNDLE SPECIAL - STOP IN TODAY',
      specTicks: ['Climate cab', 'Quick-attach loader', '0% APR 84 mos'],
      receiptRows: [
        { label: 'Wheelbarrow trips', value: 'Retired' },
        { label: 'Acreage pride', value: 'All-time high' },
        { label: 'Bundle payment', value: '$319' },
      ],
      matchChapters: ['01 CAB', '02 HITCH', '03 $319'],
    },
    {
      headline: 'Yes, you technically survived last winter without a cab. Why do it twice?',
      kicker: 'Package Deal',
      priceLine: '$319 / mo',
      cta: 'Hold bundle pricing',
      boringText: 'UTILITY TRACTOR IN STOCK - READY FOR DELIVERY - CALL US',
      specTicks: ['Heated/AC cab', 'Gravel box blade', 'Same-week drop'],
      receiptRows: [
        { label: 'Cold-morning regrets', value: '0' },
        { label: 'Loader lift torque', value: 'Plenty' },
        { label: 'One monthly bill', value: '$319' },
      ],
      matchChapters: ['01 YARD', '02 WORK', '03 $319'],
    },
  ],
};
