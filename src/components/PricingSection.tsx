import { PRICING_TIERS, type OrderPackageId } from '../data/pricing';

interface PricingSectionProps {
  onOpenModal: (pkg: OrderPackageId) => void;
}

export function PricingSection({ onOpenModal }: PricingSectionProps) {
  return (
    <section className="band band-mist" id="pricing">
      <div className="container">
        <p className="section-eyebrow">04 / Per-Reel Pricing</p>
        <h2 className="section-title">
          Zero monthly retainers. Pay <em>per finished reel.</em>
        </h2>
        <p className="section-lead">
          Order a single cut when a marquee unit rolls off the truck, or stock
          pack credits to bring your studio rate down to $60/reel — delivered in
          48 hours with zero long-term contracts.
        </p>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`price-card${tier.featured ? ' featured' : ''}`}
            >
              <span className="price-tag">{tier.tag}</span>
              <h3>{tier.title}</h3>
              <div className="price-amount">
                {tier.amount}
                <span>{tier.cadence}</span>
              </div>
              <div className="price-subnote">{tier.subnote}</div>
              <ul className="price-list">
                {tier.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn btn-${tier.buttonVariant}`}
                onClick={() => onOpenModal(tier.id)}
              >
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="free-sample-strip">
          <div className="free-sample-copy">
            <span className="free-sample-kicker">ZERO-RISK STUDIO TEST</span>
            <h3>Test Us On 1 Unit First — Free ($0)</h3>
            <p>
              Send one live listing off your lot or website. Our editors will
              cut, color-grade, and sound-mix a real 9:16 sample in 48 hours so
              you can judge the craft before spending a dollar.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-cobalt free-sample-btn"
            onClick={() => onOpenModal('free-sample')}
          >
            Send 1 Listing Free →
          </button>
        </div>
      </div>
    </section>
  );
}
