import { Link } from 'react-router-dom';
import type { OrderPackageId } from '../data/pricing';
import { useAuth } from '../lib/auth';
import { ADMIN_PATH } from '../lib/supabase';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenModal: (pkg?: OrderPackageId) => void;
}

export function Header({ onOpenModal }: HeaderProps) {
  const { user, isAdmin } = useAuth();
  const portalHref = isAdmin ? ADMIN_PATH : '/portal';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <BrandMark size={28} />
          SHOTTOREEL
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#work">Reels</a>
          <a href="#formats">Styles</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => onOpenModal('single-reel')}
          >
            Request a Reel
          </button>
        </nav>
        <div className="header-actions">
          {user ? (
            <Link to={portalHref} className="btn btn-cobalt header-cta">
              Open Portal
            </Link>
          ) : (
            <Link to="/login" className="btn btn-cobalt header-cta">
              Sign In / Sign Up
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
