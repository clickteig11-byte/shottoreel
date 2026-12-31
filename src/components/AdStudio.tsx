import { useEffect, useRef, useState } from 'react';
import { NICHE_ORDER, NICHES, type NicheKey } from '../data/niches';
import type { OrderPackageId } from '../data/pricing';

const DURATION_MS = 15000;

interface AdStudioProps {
  activeNiche: NicheKey;
  onSelectNiche: (key: NicheKey, scrollTarget?: 'work' | 'studio' | null) => void;
  onOpenModal: (pkg?: OrderPackageId) => void;
}

export function AdStudio({
  activeNiche,
  onSelectNiche,
  onOpenModal,
}: AdStudioProps) {
  const niche = NICHES[activeNiche];
  const [dealer, setDealer] = useState(niche.dealer);
  const [offer, setOffer] = useState(niche.offer);
  const [model, setModel] = useState(niche.model);
  const [viewMode, setViewMode] = useState<'finished' | 'raw'>('finished');
  const [playing, setPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);

  const playingRef = useRef(playing);
  const viewModeRef = useRef(viewMode);
  const elapsedRef = useRef(elapsedMs);
  playingRef.current = playing;
  viewModeRef.current = viewMode;
  elapsedRef.current = elapsedMs;

  useEffect(() => {
    setDealer(niche.dealer);
    setOffer(niche.offer);
    setModel(niche.model);
    elapsedRef.current = 0;
    setElapsedMs(0);
    setPlaying(true);
  }, [niche]);

  useEffect(() => {
    let rafId = 0;
    let lastTs: number | null = null;

    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = ts - lastTs;
      lastTs = ts;
      if (playingRef.current && viewModeRef.current === 'finished') {
        const next = (elapsedRef.current + dt) % DURATION_MS;
        elapsedRef.current = next;
        setElapsedMs(next);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const displayDealer = (dealer.trim() || 'YOUR DEALERSHIP').toUpperCase();
  const displayOffer = (offer.trim() || '$299/MO').toUpperCase();
  const displayModel = model.trim() || 'Featured Inventory Unit';

  const pct = Math.min(100, Math.max(0, (elapsedMs / DURATION_MS) * 100));
  const sec = Math.floor(elapsedMs / 1000);
  const zoomScale = viewMode === 'raw' ? 1 : 1 + (elapsedMs / DURATION_MS) * 0.08;

  const phase: 'hook' | 'offer' | 'cta' =
    elapsedMs < 4200 ? 'hook' : elapsedMs < 10200 ? 'offer' : 'cta';

  const phaseLabel =
    phase === 'hook'
      ? 'HOOK · 0–4s'
      : phase === 'offer'
        ? 'OFFER · 4–10s'
        : 'CTA · 10–15s';

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const nextMs = ratio * DURATION_MS;
    elapsedRef.current = nextMs;
    setElapsedMs(nextMs);
  };

  const handleReplay = () => {
    setViewMode('finished');
    elapsedRef.current = 0;
    setElapsedMs(0);
    setPlaying(true);
  };

  return (
    <section className="band band-mist" id="studio">
      <div className="container">
        <p className="section-eyebrow">02 / Raw Lot Photo → Finished Cut</p>
        <h2 className="section-title">
          Preview how our editors turn <em>one lot photo</em> into a live reel.
        </h2>
        <p className="section-lead">
          Switch dealership verticals below, toggle between the raw iPhone shot
          you send and the finished graded cut, and type your own dealership
          offer to build a live creative brief.
        </p>

        <div className="niche-tabs" role="tablist" aria-label="Choose dealership vertical">
          {NICHE_ORDER.map((key) => {
            const item = NICHES[key];
            const isActive = activeNiche === key;
            return (
              <button
                key={key}
                type="button"
                className={`niche-tab${isActive ? ' active' : ''}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectNiche(key, null)}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="studio-grid">
          <div className="stage-wrap">
            <div
              className="view-mode-toggle"
              role="group"
              aria-label="Toggle between finished reel preview and raw lot photo"
            >
              <button
                type="button"
                className={`view-mode-btn${viewMode === 'finished' ? ' active' : ''}`}
                aria-pressed={viewMode === 'finished'}
                onClick={() => setViewMode('finished')}
              >
                Finished Reel Preview
              </button>
              <button
                type="button"
                className={`view-mode-btn${viewMode === 'raw' ? ' active' : ''}`}
                aria-pressed={viewMode === 'raw'}
                onClick={() => setViewMode('raw')}
              >
                Raw Lot Photo Sent
              </button>
            </div>

            <div className="phone-frame">
              <div className={`phone-screen${viewMode === 'raw' ? ' is-raw' : ''}`}>
                <img
                  className={`stage-bg-img${viewMode === 'raw' ? ' raw-photo' : ' graded-photo'}`}
                  src={niche.img}
                  alt={
                    viewMode === 'raw'
                      ? `Raw unedited dealership photo: ${niche.imgAlt}`
                      : niche.imgAlt
                  }
                  style={{
                    transform: `scale(${zoomScale.toFixed(4)})`,
                    objectPosition: niche.imgPosition ?? 'center',
                  }}
                />

                {viewMode === 'raw' ? (
                  <>
                    <div className="raw-camera-top">
                      <span className="raw-badge">RAW CAMERA ROLL</span>
                      <span className="raw-filename">{niche.rawFileName}</span>
                    </div>
                    <div className="raw-camera-bottom">
                      <div className="raw-meta-line">{niche.rawShotMeta}</div>
                      <div className="raw-meta-sub">
                        Static phone photo · No grade · No motion · No payment hook
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="stage-scrim" />
                    <div className="stage-hud-top">
                      <span className="hud-brand-pill">{displayDealer}</span>
                      <span className="reel-format-pill">{phaseLabel}</span>
                    </div>

                    <div className={`stage-scene${phase === 'hook' ? ' active' : ''}`}>
                      <span className="scene-kicker">{niche.hookKicker}</span>
                      <div className="scene-big">{niche.hookHeadline}</div>
                      <div className="scene-sub">{niche.hookSub}</div>
                    </div>

                    <div className={`stage-scene${phase === 'offer' ? ' active' : ''}`}>
                      <span className="scene-kicker">UNIT SPECS</span>
                      <div className="scene-spec-box">
                        <div className="scene-spec-price">{displayOffer}</div>
                        <strong>{displayModel}</strong>
                        <div className="scene-spec-row">{niche.bullets}</div>
                      </div>
                    </div>

                    <div className={`stage-scene${phase === 'cta' ? ' active' : ''}`}>
                      <span className="scene-kicker">{niche.ctaBadge}</span>
                      <div className="scene-big">{displayDealer}</div>
                      <div className="scene-sub">
                        Tap below to check availability &amp; lock this payment.
                      </div>
                      <div className="scene-cta-bar">
                        <span>{niche.ctaText}</span>
                        <span>→</span>
                      </div>
                    </div>

                    <div
                      className="stage-progress-wrap"
                      role="slider"
                      tabIndex={0}
                      aria-label="Scrub creative brief timeline"
                      aria-valuemin={0}
                      aria-valuemax={15}
                      aria-valuenow={sec}
                      onClick={handleScrub}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          const next = Math.min(DURATION_MS - 100, elapsedRef.current + 1500);
                          elapsedRef.current = next;
                          setElapsedMs(next);
                        } else if (e.key === 'ArrowLeft') {
                          const next = Math.max(0, elapsedRef.current - 1500);
                          elapsedRef.current = next;
                          setElapsedMs(next);
                        }
                      }}
                    >
                      <div className="stage-progress-track">
                        <div
                          className="stage-progress-fill"
                          style={{ width: `${pct.toFixed(2)}%` }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="stage-controls">
              {viewMode === 'raw' ? (
                <button
                  type="button"
                  className="ctrl-btn ctrl-btn-cobalt"
                  style={{ width: '100%' }}
                  onClick={() => setViewMode('finished')}
                >
                  Switch to Finished Reel Preview →
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="ctrl-btn"
                    onClick={() => setPlaying((p) => !p)}
                  >
                    {playing ? 'Pause' : 'Play'}
                  </button>
                  <button type="button" className="ctrl-btn" onClick={handleReplay}>
                    Replay
                  </button>
                  <span className="ctrl-time">
                    0:{String(sec).padStart(2, '0')} / 0:15
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="customizer-panel">
            <span className="studio-brief-badge">LIVE CREATIVE BRIEF PREVIEW</span>
            <h3>Test your dealership&apos;s offer in real time</h3>
            <p className="note">
              Type your dealership name, monthly payment or rebate, and featured
              unit below. When you drop 6 phone photos, our senior editors
              color-grade every angle, animate your pricing hierarchy inside
              Reels safe zones, and mix licensed audio within 48 hours.
            </p>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="inputDealer">Dealership / Brand Name</label>
                <input
                  id="inputDealer"
                  type="text"
                  maxLength={32}
                  value={dealer}
                  onChange={(e) => setDealer(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="inputOffer">Payment / Rebate Callout</label>
                <input
                  id="inputOffer"
                  type="text"
                  maxLength={20}
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                />
              </div>
              <div className="field full">
                <label htmlFor="inputModel">Featured Unit / Listing Headline</label>
                <input
                  id="inputModel"
                  type="text"
                  maxLength={46}
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                />
              </div>
            </div>

            <div className="deliverable-strip">
              <div className="deliv-item">
                <strong>9:16 + 4:5 Cuts</strong>
                <span>Reels, Stories &amp; Feed ready</span>
              </div>
              <div className="deliv-item">
                <strong>Color + Sound</strong>
                <span>Graded &amp; mixed by editors</span>
              </div>
              <div className="deliv-item">
                <strong>From $60 / Reel</strong>
                <span>Zero monthly contracts</span>
              </div>
            </div>

            <div className="studio-actions">
              <button
                type="button"
                className="btn btn-cobalt"
                onClick={() => onOpenModal('free-sample')}
              >
                Send 1 Listing Free →
              </button>
              <a href="#pricing" className="btn btn-outline">
                See Per-Reel Pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
