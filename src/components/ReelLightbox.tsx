import { useEffect, useRef, useState } from 'react';
import { NICHES } from '../data/niches';
import { REELS, type ReelItem } from '../data/reels';

interface ReelLightboxProps {
  reelId: string | null;
  onClose: () => void;
  onSelectReel: (reelId: string) => void;
  onOrderLikeThis: (reel: ReelItem) => void;
  onTryFreeSample: (reel: ReelItem) => void;
}

function formatSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function ReelLightbox({
  reelId,
  onClose,
  onSelectReel,
  onOrderLikeThis,
  onTryFreeSample,
}: ReelLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);

  const currentIndex = reelId
    ? REELS.findIndex((item) => item.id === reelId)
    : -1;
  const reel = currentIndex >= 0 ? REELS[currentIndex] : null;

  const goPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + REELS.length) % REELS.length;
    onSelectReel(REELS[prevIdx].id);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % REELS.length;
    onSelectReel(REELS[nextIdx].id);
  };

  useEffect(() => {
    if (!reel) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [reel]);

  useEffect(() => {
    if (!reel) return;
    const vid = videoRef.current;
    if (!vid) return;

    setCurrentTime(0);
    setDuration(10);
    vid.currentTime = 0;
    vid.muted = false;

    const playPromise = vid.play();
    if (playPromise) {
      playPromise
        .then(() => {
          setIsMuted(false);
          setIsPlaying(true);
        })
        .catch(() => {
          vid.muted = true;
          setIsMuted(true);
          vid
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  }, [reel]);

  useEffect(() => {
    if (!reel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'm' || e.key === 'M') {
        const vid = videoRef.current;
        if (!vid) return;
        vid.muted = !vid.muted;
        setIsMuted(vid.muted);
      } else if (
        e.key === ' ' &&
        !(e.target instanceof HTMLButtonElement) &&
        !(e.target instanceof HTMLAnchorElement)
      ) {
        e.preventDefault();
        const vid = videoRef.current;
        if (!vid) return;
        if (vid.paused) {
          vid.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  });

  if (!reel) return null;

  const fallbackImg = NICHES[reel.niche].img;
  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const vid = videoRef.current;
    if (!vid || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    vid.currentTime = ratio * duration;
    setCurrentTime(vid.currentTime);
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-player-col">
          <div
            className="lightbox-phone"
            style={{
              backgroundImage: `url(${fallbackImg})`,
              backgroundSize: 'cover',
              backgroundPosition: NICHES[reel.niche].imgPosition ?? 'center',
            }}
          >
            <video
              key={reel.id}
              ref={videoRef}
              className="lightbox-video"
              src={reel.videoSrc}
              poster={reel.posterSrc}
              loop
              playsInline
              onClick={togglePlay}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration > 0) {
                  setDuration(e.currentTarget.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            <div className="lightbox-video-top" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className={`lightbox-audio-pill${isMuted ? ' muted' : ''}`}
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute studio sound' : 'Mute studio sound'}
              >
                {isMuted ? (
                  <>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                    <span>Unmute Audio</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>

            <div className="lightbox-controls">
              <div
                className="lightbox-progress-wrap"
                role="slider"
                tabIndex={0}
                aria-label="Scrub reel timeline"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                onClick={handleScrub}
                onKeyDown={(e) => {
                  const vid = videoRef.current;
                  if (!vid) return;
                  if (e.key === 'ArrowRight') {
                    vid.currentTime = Math.min(duration, vid.currentTime + 1);
                  } else if (e.key === 'ArrowLeft') {
                    vid.currentTime = Math.max(0, vid.currentTime - 1);
                  }
                }}
              >
                <div className="lightbox-progress-track">
                  <div
                    className="lightbox-progress-fill"
                    style={{ width: `${progressPct.toFixed(2)}%` }}
                  />
                </div>
              </div>

              <div className="lightbox-control-row">
                <button
                  type="button"
                  className="lightbox-ctrl-btn"
                  onClick={togglePlay}
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  className="lightbox-ctrl-btn"
                  onClick={toggleMute}
                >
                  {isMuted ? 'Unmute' : 'Mute'}
                </button>
                <span className="lightbox-time">
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lightbox-info-col">
          <div className="lightbox-info-top">
            <span className="lightbox-counter">
              SCREENING ROOM · {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(REELS.length).padStart(2, '0')}
            </span>
            <div className="lightbox-nav-btns">
              <button
                type="button"
                className="lightbox-icon-btn"
                aria-label="Previous reel"
                onClick={goPrev}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-icon-btn"
                aria-label="Next reel"
                onClick={goNext}
              >
                →
              </button>
              <button
                type="button"
                className="lightbox-icon-btn"
                aria-label="Close screening room"
                onClick={onClose}
              >
                ×
              </button>
            </div>
          </div>

          <div className="lightbox-tags">
            <span className="lightbox-tag-cobalt">{reel.hookStyle}</span>
            <span className="lightbox-tag-neutral">{reel.packCut}</span>
            <span className="lightbox-tag-neutral">{reel.duration}</span>
          </div>

          <div className="lightbox-dealer">{reel.dealer}</div>
          <h3 id="lightboxTitle" className="lightbox-title">
            {reel.title}
          </h3>

          <p className="lightbox-notes">{reel.editorNotes}</p>

          <div className="lightbox-breakdown">
            <div className="breakdown-row">
              <span className="breakdown-label">3-BEAT RHYTHM</span>
              <span className="breakdown-val">{reel.beatBreakdown}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-label">SOUND &amp; FOLEY</span>
              <span className="breakdown-val">{reel.soundCue}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-label">SENT TO STUDIO</span>
              <span className="breakdown-val">{reel.sentSummary}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-label">AD SPECS</span>
              <span className="breakdown-val">
                1080×1920 (9:16 Reels) + 1080×1350 (4:5 Feed) · Cleared Audio
              </span>
            </div>
          </div>

          <div className="lightbox-actions">
            <button
              type="button"
              className="btn btn-cobalt lightbox-cta-main"
              onClick={() => onOrderLikeThis(reel)}
            >
              Order a Cut Like This ($95/reel)
            </button>
            <button
              type="button"
              className="btn btn-outline lightbox-cta-sub"
              onClick={() => onTryFreeSample(reel)}
            >
              Test Us On 1 Unit Free ($0) →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
