import { useState } from 'react';
import { Header } from './components/Header';
import { LayeredHero } from './components/LayeredHero';
import { StatsBar } from './components/StatsBar';
import { ReelShowcase } from './components/ReelShowcase';
import { ReelLightbox } from './components/ReelLightbox';
import { AdStudio } from './components/AdStudio';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { RoiCalculator } from './components/RoiCalculator';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { RemakeModal } from './components/RemakeModal';
import { isNicheKey, type NicheKey } from './data/niches';
import type { OrderPackageId } from './data/pricing';
import type { ReelFilterKey, ReelItem } from './data/reels';

function readInitialNicheFromUrl(): { key: NicheKey; fromUrl: boolean } {
  const params = new URLSearchParams(window.location.search);
  const queryNiche = params.get('niche');
  if (isNicheKey(queryNiche)) {
    return { key: queryNiche, fromUrl: true };
  }
  const pathSlug = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
  if (isNicheKey(pathSlug)) {
    return { key: pathSlug, fromUrl: true };
  }
  return { key: 'golf-carts', fromUrl: false };
}

export function App() {
  const initial = readInitialNicheFromUrl();
  const [activeNiche, setActiveNiche] = useState<NicheKey>(initial.key);
  const [hasSelectedRoute, setHasSelectedRoute] = useState<boolean>(
    initial.fromUrl
  );
  const [reelFilter, setReelFilter] = useState<ReelFilterKey>(
    initial.fromUrl &&
      (initial.key === 'golf-carts' || initial.key === 'powersports')
      ? initial.key
      : 'all'
  );
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPackage, setModalPackage] =
    useState<OrderPackageId>('free-sample');
  const [modalReferenceTitle, setModalReferenceTitle] = useState<string | null>(
    null
  );

  const openOrderModal = (
    pkg: OrderPackageId = 'free-sample',
    opts?: { niche?: NicheKey; referenceTitle?: string | null }
  ) => {
    if (opts?.niche) {
      setActiveNiche(opts.niche);
    }
    setModalPackage(pkg);
    setModalReferenceTitle(opts?.referenceTitle ?? null);
    setModalOpen(true);
  };

  const handleSelectNiche = (
    key: NicheKey,
    scrollTarget: 'work' | 'studio' | null = null
  ) => {
    setActiveNiche(key);
    setHasSelectedRoute(true);
    setReelFilter(
      key === 'golf-carts' || key === 'powersports' ? key : 'all'
    );

    const url = new URL(window.location.href);
    url.searchParams.set('niche', key);
    window.history.replaceState(null, '', url.toString());

    if (scrollTarget) {
      document
        .getElementById(scrollTarget)
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderLikeThis = (reel: ReelItem) => {
    setActiveReelId(null);
    openOrderModal('single-reel', {
      niche: reel.niche,
      referenceTitle: `${reel.dealer} — ${reel.title}`,
    });
  };

  const handleTryFreeFromLightbox = (reel: ReelItem) => {
    setActiveReelId(null);
    openOrderModal('free-sample', {
      niche: reel.niche,
      referenceTitle: `${reel.dealer} — ${reel.title}`,
    });
  };

  return (
    <>
      <Header onOpenModal={(pkg) => openOrderModal(pkg ?? 'single-reel')} />
      <main id="top">
        <LayeredHero
          activeNiche={activeNiche}
          hasSelectedRoute={hasSelectedRoute}
          onSelectNiche={handleSelectNiche}
          onOpenReel={(id) => setActiveReelId(id)}
          onOpenModal={(pkg) => openOrderModal(pkg ?? 'free-sample')}
        />
        <StatsBar />
        <ReelShowcase
          activeFilter={reelFilter}
          onChangeFilter={(filter) => {
            setReelFilter(filter);
            if (filter !== 'all') {
              setActiveNiche(filter);
            }
          }}
          onSelectReel={(id) => setActiveReelId(id)}
        />
        <AdStudio
          activeNiche={activeNiche}
          onSelectNiche={handleSelectNiche}
          onOpenModal={(pkg) => openOrderModal(pkg ?? 'free-sample')}
        />
        <ProcessSection />
        <PricingSection onOpenModal={(pkg) => openOrderModal(pkg)} />
        <RoiCalculator onOpenModal={(pkg) => openOrderModal(pkg)} />
        <FaqSection />
      </main>
      <Footer />
      <ReelLightbox
        reelId={activeReelId}
        onClose={() => setActiveReelId(null)}
        onSelectReel={(id) => setActiveReelId(id)}
        onOrderLikeThis={handleOrderLikeThis}
        onTryFreeSample={handleTryFreeFromLightbox}
      />
      <RemakeModal
        open={modalOpen}
        defaultNiche={activeNiche}
        defaultPackage={modalPackage}
        referenceReelTitle={modalReferenceTitle}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default App;
