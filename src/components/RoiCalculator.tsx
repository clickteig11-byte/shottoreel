import { useState } from 'react';
import type { OrderPackageId } from '../data/pricing';

interface RoiCalculatorProps {
  onOpenModal: (pkg: OrderPackageId) => void;
}

function getTierForCount(count: number): {
  rate: number;
  savingsLabel: string;
  tierName: string;
  packageId: OrderPackageId;
} {
  if (count >= 25) {
    return {
      rate: 60,
      savingsLabel: 'Save 37%',
      tierName: '25-Reel Dealer Drop Rate',
      packageId: 'drop-25',
    };
  }
  if (count >= 10) {
    return {
      rate: 75,
      savingsLabel: 'Save 21%',
      tierName: '10-Reel Lot Pack Rate',
      packageId: 'pack-10',
    };
  }
  return {
    rate: 95,
    savingsLabel: 'Single-Cut Rate',
    tierName: 'Pay As You Go Rate',
    packageId: 'single-reel',
  };
}

export function RoiCalculator({ onOpenModal }: RoiCalculatorProps) {
  const [reelCount, setReelCount] = useState(10);
  const [gross, setGross] = useState(4500);

  const tier = getTierForCount(reelCount);
  const totalCost = reelCount * tier.rate;
  const unitsToBreakEven = totalCost / gross;
  const oneUnitCoverage = gross / totalCost;
  const twoUnitsProfit = gross * 2;
  const twoUnitsReturn = twoUnitsProfit / totalCost;

  return (
    <section className="band" id="roi">
      <div className="container">
        <p className="section-eyebrow">04 / Per-Reel Volume &amp; ROI Calculator</p>
        <h2 className="section-title">
          See your exact rate — and how fast <em>one unit</em> pays it back.
        </h2>

        <div className="roi-grid">
          <div className="panel roi-inputs-panel">
            <div className="slider-block">
              <div className="slider-head">
                <label htmlFor="calcReels">How many reels do you want cut?</label>
                <span className="mono">
                  {reelCount} {reelCount === 1 ? 'reel' : 'reels'}
                </span>
              </div>
              <input
                type="range"
                id="calcReels"
                min={1}
                max={30}
                step={1}
                value={reelCount}
                onChange={(e) => setReelCount(Number(e.target.value))}
              />
              <div className="slider-scale">
                <span>1–9 · $95/reel</span>
                <span>10–24 · $75/reel</span>
                <span>25–30 · $60/reel</span>
              </div>
            </div>

            <div className="slider-block">
              <div className="slider-head">
                <label htmlFor="calcGross">Avg. Gross Profit Per Unit Sold</label>
                <span className="mono">${gross.toLocaleString('en-US')}</span>
              </div>
              <input
                type="range"
                id="calcGross"
                min={1500}
                max={25000}
                step={250}
                value={gross}
                onChange={(e) => setGross(Number(e.target.value))}
              />
              <div className="slider-scale">
                <span>$1,500</span>
                <span>$12,500</span>
                <span>$25,000</span>
              </div>
            </div>

            <div className="roi-tier-bar">
              <span>
                Active tier: <strong>{tier.tierName}</strong>
              </span>
              <button
                type="button"
                className="btn btn-cobalt roi-book-btn"
                onClick={() => onOpenModal(tier.packageId)}
              >
                Order {reelCount} {reelCount === 1 ? 'Reel' : 'Reels'} ($
                {totalCost.toLocaleString('en-US')}) →
              </button>
            </div>
          </div>

          <div className="panel">
            <div className="roi-results">
              <div className="roi-box featured">
                <div className="roi-num">${tier.rate} / reel</div>
                <div className="roi-lbl">
                  ${totalCost.toLocaleString('en-US')} total for {reelCount}{' '}
                  finished {reelCount === 1 ? 'reel' : 'reels'} ·{' '}
                  {tier.savingsLabel}
                </div>
              </div>
              <div className="roi-box">
                <div className="roi-num">
                  {unitsToBreakEven.toFixed(2)} units
                </div>
                <div className="roi-lbl">
                  Units to Break Even · 1 unit covers{' '}
                  {oneUnitCoverage.toFixed(1)}× your order
                </div>
              </div>
              <div className="roi-box">
                <div className="roi-num">
                  ${twoUnitsProfit.toLocaleString('en-US')}
                </div>
                <div className="roi-lbl">
                  Profit on 2 Extra Units · {twoUnitsReturn.toFixed(1)}× return
                  on creative
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
