import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  DEFAULT_HERO_LEAD,
  HERO_CARDS,
  HERO_CHIP_ORDER,
  NICHES,
  type NicheKey,
} from '../data/niches';
import { getReelById } from '../data/reels';
import type { OrderPackageId } from '../data/pricing';
import { useAuth } from '../lib/auth';
import { ADMIN_PATH } from '../lib/supabase';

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
}: LayeredHeroProps) {
  const { user, isAdmin } = useAuth();
  const portalHref = isAdmin ? ADMIN_PATH : '/portal';
  const current = NICHES[activeNiche];
  const heroLead = hasSelectedRoute ? current.heroLead : DEFAULT_HERO_LEAD;

  return (
    <section className="hero hero-layered" aria-label="ShotToReel hero">
      <div className="hero-guides" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="hero-layered-stage">
        <h1 className="hero-layered-title">
          <span className="hlt-line hlt-raw">RAW</span>
          <span className="hlt-line hlt-photos">PHOTOS</span>
          <span className="hlt-line hlt-into">INTO</span>
          <span className="hlt-line hlt-reels">
            REELS<span className="hlt-cobalt">.</span>
          </span>
        </h1>

        <div className="hero-layered-deck">
          {HERO_CARDS.map((card) => {
            const nicheData = NICHES[card.niche];
            const reel = getReelById(card.reelId);
            return (
              <div
                key={card.position}
                className={`hero-reel-card hero-reel-layered card-layered-${card.position}`}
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

        <div className="hero-layered-copy">
          {hasSelectedRoute && (
            <div className="active-route-banner">
              shottoreel.com{current.route} · {current.tabLabel}
            </div>
          )}

          <p className="hero-layered-lead">{heroLead}</p>

          <div className="hero-cta-row">
            <Link
              to={user ? portalHref : '/login?mode=signup'}
              className="btn btn-cobalt"
            >
              {user ? 'Open Client Portal →' : 'Create Free Account →'}
            </Link>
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
                    /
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
