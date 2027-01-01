import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandMark size={24} />
          SHOTTOREEL
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#work">Reels</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="footer-meta">
          ShotToReel.com · Boutique Vertical Ad Studio · Hand-Cut for
          High-Ticket Dealerships
        </div>
      </div>
    </footer>
  );
}
