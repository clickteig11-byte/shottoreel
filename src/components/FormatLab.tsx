import { useState } from 'react';
import { HERO_CHIP_ORDER, NICHES, type NicheKey } from '../data/niches';
import {
  EDIT_FORMATS,
  LAB_HOOKS,
  type EditFormatId,
} from '../data/formatLab';
import type { OrderPackageId } from '../data/pricing';

interface FormatLabProps {
  activeNiche: NicheKey;
  onChangeNiche: (niche: NicheKey) => void;
  onRequestStyle: (pkg: OrderPackageId, referenceTitle: string) => void;
}

export function FormatLab({
  activeNiche,
  onChangeNiche,
  onRequestStyle,
}: FormatLabProps) {
  const [compareMode, setCompareMode] = useState<'cut' | 'boring'>('cut');
  const [formatId, setFormatId] = useState<EditFormatId>('pov-caption');
  const [hookIdx, setHookIdx] = useState<number>(0);

  const nicheData = NICHES[activeNiche];
  const hooks = LAB_HOOKS[activeNiche];
  const activeHook = hooks[hookIdx % hooks.length];
  const activeFormat =
    EDIT_FORMATS.find((f) => f.id === formatId) ?? EDIT_FORMATS[0];

  const handleShuffleHook = () => {
    setHookIdx((prev) => (prev + 1) % hooks.length);
  };

  const handlePickNiche = (key: NicheKey) => {
    onChangeNiche(key);
    setHookIdx(0);
  };

  return (
    <section className="band band-mist" id="formats">
      <div className="container">
        <div className="lab-header">
          <div>
            <p className="section-eyebrow">02 / Five Cuts, Zero Templates</p>
            <h2 className="section-title">
              Same lot photo. Completely different energy.
            </h2>
            <p className="section-lead">
              Most dealership ads look copy-pasted from the exact same flyer.
              Flip the switch below to see how we turn a stiff listing into five
              different cuts people actually finish — and laugh at.
            </p>
          </div>
          <div className="lab-mode-toggle" role="tablist" aria-label="Compare creative style">
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'boring'}
              className={`lab-mode-btn${compareMode === 'boring' ? ' active boring' : ''}`}
              onClick={() => setCompareMode('boring')}
            >
              Typical Lot Post
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'cut'}
              className={`lab-mode-btn${compareMode === 'cut' ? ' active cut' : ''}`}
              onClick={() => setCompareMode('cut')}
            >
              ShotToReel Cut
            </button>
          </div>
        </div>

        <div className="lab-grid">
          <div className="lab-stage-col">
            <div
              className={`lab-phone${compareMode === 'boring' ? ' is-boring' : ` fmt-${formatId}`}`}
              aria-live="polite"
            >
              <img
                src={nicheData.img}
                alt={`${nicheData.model} ${compareMode === 'boring' ? 'typical unedited post' : activeFormat.name}`}
                className="lab-phone-img"
                style={{ objectPosition: nicheData.imgPosition ?? 'center' }}
              />
              <div className="lab-phone-grain" aria-hidden="true" />
              <div className="lab-phone-scrim" aria-hidden="true" />

              {compareMode === 'boring' ? (
                <div className="lab-boring-overlay">
                  <div className="lab-boring-banner">
                    <span className="lab-boring-kicker">UNEDITED LOT POST</span>
                    <p>{activeHook.boringText}</p>
                  </div>
                  <div className="lab-boring-badge">
                    Avg. buyer scroll-past: 0.8 sec
                  </div>
                </div>
              ) : (
                <div className={`lab-cut-overlay fmt-${formatId}`}>
                  {formatId === 'pov-caption' && (
                    <>
                      <div className="lab-pov-bar">{activeHook.headline}</div>
                      <div className="lab-payoff-bar">
                        <div>
                          <span className="lab-payoff-dealer">{activeHook.kicker}</span>
                          <strong className="lab-payoff-price">{activeHook.priceLine}</strong>
                        </div>
                        <span className="lab-payoff-cta">{activeHook.cta}</span>
                      </div>
                    </>
                  )}

                  {formatId === 'paper-spec' && (
                    <>
                      <div className="lab-spec-card">
                        <div className="lab-spec-top">
                          <span>LOT SPEC SHEET</span>
                          <span>{nicheData.label}</span>
                        </div>
                        <p className="lab-spec-hook">{activeHook.headline}</p>
                        <ul className="lab-spec-list">
                          {activeHook.specTicks.map((tick) => (
                            <li key={tick}>
                              <span className="lab-spec-check" aria-hidden="true">
                                +
                              </span>
                              {tick}
                            </li>
                          ))}
                        </ul>
                        <div className="lab-spec-stamp">{activeHook.priceLine}</div>
                      </div>
                    </>
                  )}

                  {formatId === 'receipt-drop' && (
                    <div className="lab-receipt">
                      <div className="lab-receipt-head">
                        <strong>{activeHook.kicker.toUpperCase()}</strong>
                        <span>UNIT CHECK</span>
                      </div>
                      <div className="lab-receipt-rule" />
                      {activeHook.receiptRows.map((row) => (
                        <div className="lab-receipt-row" key={row.label}>
                          <span>{row.label}</span>
                          <strong>{row.value}</strong>
                        </div>
                      ))}
                      <div className="lab-receipt-rule" />
                      <div className="lab-receipt-total">
                        <span>PAYMENT</span>
                        <strong>{activeHook.priceLine}</strong>
                      </div>
                    </div>
                  )}

                  {formatId === 'beat-match' && (
                    <>
                      <div className="lab-match-top">
                        {activeHook.matchChapters.map((chap, idx) => (
                          <span
                            key={chap}
                            className={`lab-match-chip${idx === 2 ? ' accent' : ''}`}
                          >
                            {chap}
                          </span>
                        ))}
                      </div>
                      <div className="lab-match-bottom">
                        <span className="lab-match-kicker">{activeHook.kicker}</span>
                        <p className="lab-match-hook">{activeHook.headline}</p>
                        <div className="lab-match-footer">
                          <strong>{activeHook.priceLine}</strong>
                          <span>{activeHook.cta} →</span>
                        </div>
                      </div>
                    </>
                  )}

                  {formatId === 'honest-talk' && (
                    <>
                      <div className="lab-honest-tag">REAL TALK</div>
                      <div className="lab-honest-card">
                        <p>{activeHook.headline}</p>
                        <div className="lab-honest-foot">
                          <span className="lab-honest-stamp">{activeHook.priceLine}</span>
                          <span className="lab-honest-cta">{activeHook.cta}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lab-controls-col">
            <div className="lab-control-block">
              <span className="lab-label">1. Pick a dealership lot</span>
              <div className="lab-chip-row">
                {HERO_CHIP_ORDER.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`lab-chip${activeNiche === key ? ' active' : ''}`}
                    onClick={() => handlePickNiche(key)}
                  >
                    {NICHES[key].chipLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-control-block">
              <span className="lab-label">2. Pick an editing format</span>
              <div className="lab-format-row">
                {EDIT_FORMATS.map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    className={`lab-format-btn${formatId === fmt.id && compareMode === 'cut' ? ' active' : ''}`}
                    onClick={() => {
                      setFormatId(fmt.id);
                      setCompareMode('cut');
                    }}
                  >
                    {fmt.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-note-card">
              <div className="lab-note-head">
                <div>
                  <span className="lab-note-eyebrow">
                    {compareMode === 'boring' ? 'WHY IT GETS SKIPPED' : activeFormat.name.toUpperCase()}
                  </span>
                  <h3>
                    {compareMode === 'boring'
                      ? 'Brochure copy triggers scroll-past'
                      : `Hook ${(hookIdx % hooks.length) + 1} of ${hooks.length}`}
                  </h3>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setCompareMode('cut');
                    handleShuffleHook();
                  }}
                >
                  Shuffle Hook →
                </button>
              </div>

              <p className="lab-note-body">
                {compareMode === 'boring'
                  ? 'Leading with ALL-CAPS specs and "CALL FOR PRICE" makes shoppers tune out before they ever want the unit. Our editors flip the order: human hook first, tactile proof second, price as the payoff.'
                  : activeFormat.whyItWorks}
              </p>

              <div className="lab-meta-grid">
                <div className="lab-meta-box">
                  <span className="lab-meta-kicker">PACING &amp; CUTS</span>
                  <span className="lab-meta-val">{activeFormat.pacingNote}</span>
                </div>
                <div className="lab-meta-box">
                  <span className="lab-meta-kicker">SOUND &amp; FOLEY</span>
                  <span className="lab-meta-val">{activeFormat.foleyNote}</span>
                </div>
              </div>
            </div>

            <div className="lab-action-row">
              <button
                type="button"
                className="btn btn-cobalt"
                onClick={() =>
                  onRequestStyle(
                    'free-sample',
                    `${nicheData.label} — ${activeFormat.name} ("${activeHook.headline}")`
                  )
                }
              >
                Try This Style Free ($0) →
              </button>
              <span className="lab-guarantee-note">
                Every 10-pack mixes formats so your feed never repeats itself.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
