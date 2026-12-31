import type { OrderPackageId } from '../data/pricing';

interface HeaderProps {
  onOpenModal: (pkg?: OrderPackageId) => void;
}

export function Header({ onOpenModal }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          SHOTTOREEL
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#work">Reels</a>
          <a href="#studio">Preview</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <button
          type="button"
          className="btn btn-cobalt"
          onClick={() => onOpenModal('single-reel')}
        >
          Order a Reel
        </button>
      </div>
    </header>
  );
}
