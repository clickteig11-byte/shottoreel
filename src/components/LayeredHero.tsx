import { Fragment } from 'react';
import {
  DEFAULT_HERO_LEAD,
  HERO_CARDS,
  HERO_CHIP_ORDER,
  NICHES,
  type NicheKey,
} from '../data/niches';
import { getReelById } from '../data/reels';
import type { OrderPackageId } from '../data/pricing';

interface LayeredHeroProps {
  activeNiche: NicheKey;
  hasSelectedRoute: boolean;
  onSelectNiche: (key: NicheKey, scrollTarget?: 'work' | 'studio' | null) => void;
  onOpenReel: (reelId: string) => void;
  onOpenModal: (pkg?: OrderPackageId) => void;
}

export function LayeredHero({
  activeNiche,
  hasSelectedRoute,
  onSelectNiche,
  onOpenReel,
  onOpenModal,
}: LayeredHeroProps) {
  const current = NICHES[activeNiche];
  const heroLead = hasSelectedRoute ? current.heroLead : DEFAULT_HERO_LEAD;

  return (
    <section className="hero" aria-label="ShotToReel hero">
      <div className="hero-guides" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="hero-stage">
        <h1 className="sr-only">
          Raw photos into reels. Hand-cut vertical video ads from your dealership lot photos.
        </h1>

        <div className="type-row-top" aria-hidden="true">
          <span className="mono-display word-raw">RAW</span>
          <span className="mono-display word-photos">PHOTOS</span>
        </div>

        <div className="type-row-mid" aria-hidden="true">
          <span className="mono-display word-into">INTO</span>
        </div>

        <div className="hero-frames-layer hero-frames-layer-duo">
          <div className="spec-chip spec-chip-fun chip-fun-left">☀️ Boat Reels</div>
          <div className="spec-chip spec-chip-fun chip-fun-right">🌴 Golf Carts</div>
          <div className="spec-chip spec-chip-sun chip-fun-bottom">48hr Delivery · From $60</div>

          {HERO_CARDS.map((card) => {
            const nicheData = NICHES[card.niche];
            const reel = getReelById(card.reelId);
            return (
              <div
                key={card.position}
                className={`hero-reel-card hero-reel-duo card-duo-${card.position}`}
                role="button"
                tabIndex={0}
                aria-label={card.ariaLabel}
                onClick={() => onOpenReel(card.reelId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenReel(card.reelId);
                  }
                }}
              >
                <div
                  className="hero-reel-inner"
                  style={{
                    backgroundImage: `url(${nicheData.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: nicheData.imgPosition ?? 'center',
                  }}
                >
                  {reel && (
                    <video
                      className="hero-reel-video"
                      src={reel.videoSrc}
                      poster={reel.posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    />
                  )}
                  <div className="hero-reel-sound-hint" aria-hidden="true">
                    <span className="play-triangle" />
                    <span>Watch with Sound</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="type-row-bottom" aria-hidden="true">
          <span className="mono-display word-reels">
            REELS<span className="dot-cobalt">.</span>
          </span>
        </div>

        <div className="hero-foreground-copy">
          {hasSelectedRoute && (
            <div className="active-route-banner">
              shottoreel.com{current.route} · {current.tabLabel}
            </div>
          )}
          <p className="hero-lead">{heroLead}</p>
          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-cobalt"
              onClick={() => onOpenModal('free-sample')}
            >
              Send 1 Listing Free →
            </button>
            <a href="#work" className="btn btn-outline">
              Watch Live Reels
            </a>
          </div>
          <div
            className="hero-niche-strip"
            role="group"
            aria-label="Filter by dealership vertical"
          >
            {HERO_CHIP_ORDER.map((key, idx) => (
              <Fragment key={key}>
                {idx > 0 && (
                  <span className="niche-star" aria-hidden="true">
                    ✦
                  </span>
                )}
                <button
                  type="button"
                  className={`niche-chip-btn${hasSelectedRoute && activeNiche === key ? ' active' : ''}`}
                  onClick={() => onSelectNiche(key, 'work')}
                >
                  {NICHES[key].chipLabel}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
