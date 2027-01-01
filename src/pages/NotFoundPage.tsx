import { Link } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';

export function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 18,
          }}
        >
          <BrandMark size={36} />
        </div>
        <p className="portal-kicker">404</p>
        <h1 className="auth-title">Page not found</h1>
        <p className="auth-sub">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-cobalt">
          Back to ShotToReel
        </Link>
      </div>
    </div>
  );
}
