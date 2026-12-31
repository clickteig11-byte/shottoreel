const STEPS = [
  {
    idx: '01 · DROP 6 PHONE PHOTOS',
    title: 'Send 6 daylight lot shots',
    body: 'Snap 6 steady iPhone photos around the unit, note the stock number and monthly payment or rebate you want pushed, and drop them into your private studio link in under 5 minutes.',
  },
  {
    idx: '02 · EDITORS CUT, GRADE & MIX',
    title: 'Senior editors craft your reel',
    body: 'Our motion editors, colorists, and direct-response creatives lift harsh lot shadows, animate crisp payment callouts inside Reels safe zones, and mix a cleared beat with subtle sound design.',
  },
  {
    idx: '03 · LAUNCH AD-READY MP4S IN 48HRS',
    title: 'Drop straight into Meta Ads',
    body: 'Within 48 hours your finished 9:16 Reels and matching 4:5 Feed MP4 files arrive in your inbox with suggested primary copy — ready for your team or ad buyer to launch immediately.',
  },
];

const INCLUDED_ITEMS = [
  {
    title: 'Pro Color Grading',
    detail: 'Lot glare tamed, skies & gelcoat or paint popped',
  },
  {
    title: 'Kinetic Payment Callouts',
    detail: 'Monthly payment, APR & rebate hierarchy that stops thumbs',
  },
  {
    title: 'Licensed Beat & SFX Mix',
    detail: 'Commercially cleared tracks with tactile sound hits',
  },
  {
    title: 'Reels Safe-Zone Framing',
    detail: 'Every headline kept clear of Meta buttons & captions',
  },
  {
    title: 'Bonus 4:5 Feed Cut',
    detail: 'Matching Facebook & Instagram Feed crop included free',
  },
  {
    title: '1 Round of Revisions',
    detail: 'Fast price, copy, or pacing tweaks with zero friction',
  },
];

export function ProcessSection() {
  return (
    <section className="band" id="process">
      <div className="container">
        <p className="section-eyebrow">03 / Studio Craft &amp; Process</p>
        <h2 className="section-title">
          From camera roll to <em>ad-ready reels</em> in 48 hours.
        </h2>
        <p className="section-lead">
          No filming crews, no week-long agency handoffs, and no monthly
          retainers. Just senior editors cutting high-converting vertical ads
          around the exact units sitting on your lot today.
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
              Every single cut — whether $95 pay-as-you-go or $60 dealer drop —
              ships to the same studio finish.
            </span>
          </div>
          <div className="included-grid">
            {INCLUDED_ITEMS.map((item) => (
              <div className="included-cell" key={item.title}>
                <span className="included-check" aria-hidden="true">
                  ✓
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
