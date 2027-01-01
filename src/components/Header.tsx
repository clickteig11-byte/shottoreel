import { Link } from 'react-router-dom';
import type { OrderPackageId } from '../data/pricing';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenModal: (pkg?: OrderPackageId) => void;
}

export function Header({ onOpenModal }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <BrandMark size={28} />
          SHOTTOREEL
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#work">Reels</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <Link to="/login">Client Login</Link>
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
