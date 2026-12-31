import { useRef, useState } from 'react';
import { NICHES } from '../data/niches';
import {
  REELS,
  REEL_FILTERS,
  type ReelFilterKey,
  type ReelItem,
} from '../data/reels';

interface ReelShowcaseProps {
  activeFilter: ReelFilterKey;
  onChangeFilter: (filter: ReelFilterKey) => void;
  onSelectReel: (reelId: string) => void;
}

interface ReelCardProps {
  reel: ReelItem;
  onSelect: () => void;
}

function ReelCard({ reel, onSelect }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const fallbackImg = NICHES[reel.niche].img;

  const startPreview = () => {
    setIsHovering(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const stopPreview = () => {
    setIsHovering(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
  };

  return (
    <article className="reel-card">
      <button
        type="button"
        className="reel-card-trigger"
        aria-label={`Screen ${reel.dealer}: ${reel.title} with sound`}
        onClick={onSelect}
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
        onFocus={startPreview}
        onBlur={stopPreview}
      >
        <div
          className="reel-card-media"
          style={{
            backgroundImage: `url(${fallbackImg})`,
            backgroundSize: 'cover',
            backgroundPosition: NICHES[reel.niche].imgPosition ?? 'center',
          }}
        >
          <video
            ref={videoRef}
            className="reel-card-video"
            src={reel.videoSrc}
            poster={reel.posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="reel-card-scrim" aria-hidden="true" />

          <div className="reel-card-top">
            <span className="reel-card-niche">{reel.nicheLabel}</span>
            <span className="reel-card-duration">{reel.durationLabel}</span>
          </div>

          <div
            className={`reel-card-play${isHovering ? ' active' : ''}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </div>

          <div className="reel-card-bottom-cue" aria-hidden="true">
            <span className="reel-hook-pill">{reel.hookStyle}</span>
          </div>
        </div>

        <div className="reel-card-body">
          <div className="reel-card-dealer">{reel.dealer}</div>
          <h3 className="reel-card-title">{reel.title}</h3>
          <div className="reel-card-footer">
            <span className="reel-card-price">{reel.packCut}</span>
            <span className="reel-card-watch">Screen →</span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function ReelShowcase({
  activeFilter,
  onChangeFilter,
  onSelectReel,
}: ReelShowcaseProps) {
  const filteredReels =
    activeFilter === 'all'
      ? REELS
      : REELS.filter((reel) => reel.niche === activeFilter);

  return (
    <section className="band" id="work">
      <div className="container">
        <div className="screening-header">
          <div>
            <p className="section-eyebrow">01 / Reel Screening Room</p>
            <h2 className="section-title">
              Three flagship cuts. Built from <em>raw lot photos.</em>
            </h2>
            <p className="section-lead">
              Hover any reel to preview 60fps motion, or click to screen full-size
              with custom stereo sound design, color grading notes, and exact
              per-reel cut pricing.
            </p>
          </div>
        </div>

        <div
          className="niche-tabs"
          role="tablist"
          aria-label="Filter screening room by vertical"
        >
          {REEL_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`niche-tab${isActive ? ' active' : ''}`}
                onClick={() => onChangeFilter(filter.key)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="reel-grid reel-grid-flagship">
          {filteredReels.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              onSelect={() => onSelectReel(reel.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
