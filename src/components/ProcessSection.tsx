const STEPS = [
  {
    idx: '01 · DROP 6 PHONE PHOTOS',
    title: 'Shoot it on the lot with your phone',
    body: 'Six daylight photos around the unit, the stock number, and the payment or rebate you want pushed. Drop them in your portal in under five minutes — dirty windshield optional, we clean up the glare.',
  },
  {
    idx: '02 · PICK A VIBE, WE CUT & MIX',
    title: 'Editors pick the hook, pace & foley',
    body: 'Instead of recycling one tired flyer template, our editors rotate five distinct cut styles — deadpan POV jokes, tactile spec cards, receipts, beat cuts, and straight-talk offers — graded to one consistent camera look with real sound hits.',
  },
  {
    idx: '03 · POST IN 48 HOURS',
    title: 'Ready for Reels, Stories & Feed',
    body: 'Within 48 hours your 9:16 Reel and matching 4:5 Feed MP4 land in your portal with suggested ad copy. Preview with sound, leave quick notes if a price moves, approve, and download.',
  },
];

const INCLUDED_ITEMS = [
  {
    title: 'Anti-Template Rotation',
    detail: 'No two units in a pack share the exact same layout or hook',
  },
  {
    title: 'Consistent Film Grade',
    detail: 'Matched tones and subtle grain so cuts look shot on one lens',
  },
  {
    title: 'Real Foley & Cleared Audio',
    detail: 'Ambient beds, shutters, paper slaps & punchy rhythm cuts',
  },
  {
    title: 'Price Held as the Payoff',
    detail: 'Hook earns the laugh first — payment lands when they care',
  },
  {
    title: 'Bonus 4:5 Feed Cut',
    detail: 'Matching Facebook & Instagram Feed crop included free',
  },
  {
    title: '1 Round of Fast Tweaks',
    detail: 'Swap a price, trim a beat, or change copy right in your portal',
  },
];

export function ProcessSection() {
  return (
    <section className="band" id="process">
      <div className="container">
        <p className="section-eyebrow">03 / Studio Craft &amp; Process</p>
        <h2 className="section-title">
          Camera roll to ad people actually watch.
        </h2>
        <p className="section-lead">
          No filming crews, no stiff script reads, and no cookie-cutter flyers.
          Just human editors who know how boat, cart, UTV, RV, and tractor
          buyers actually talk — and scroll.
        </p>

        <div className="process-grid">
          {STEPS.map((step) => (
            <div className="process-card" key={step.idx}>
              <span className="step-idx">{step.idx}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>

        <div className="included-strip">
          <div className="included-strip-head">
            <span className="included-eyebrow">INCLUDED WITH EVERY REEL</span>
            <span className="included-sub">
              Same handmade standard whether you order 1 unit ($95) or drop a
              full 25-unit lot ($60/reel).
            </span>
          </div>
          <div className="included-grid">
            {INCLUDED_ITEMS.map((item) => (
              <div className="included-cell" key={item.title}>
                <span className="included-check" aria-hidden="true">
                  +
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
