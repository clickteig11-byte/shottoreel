import { useEffect, useState, type FormEvent } from 'react';
import { NICHE_ORDER, NICHES, type NicheKey } from '../data/niches';
import {
  ORDER_PACKAGES,
  ORDER_PACKAGE_LIST,
  type OrderPackageId,
} from '../data/pricing';

interface RemakeModalProps {
  open: boolean;
  defaultNiche: NicheKey;
  defaultPackage: OrderPackageId;
  referenceReelTitle?: string | null;
  onClose: () => void;
}

export function RemakeModal({
  open,
  defaultNiche,
  defaultPackage,
  referenceReelTitle,
  onClose,
}: RemakeModalProps) {
  const [selectedPackage, setSelectedPackage] =
    useState<OrderPackageId>(defaultPackage);
  const [name, setName] = useState('');
  const [niche, setNiche] = useState<NicheKey>(defaultNiche);
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState<{
    dealerName: string;
    packageLabel: string;
    verticalLabel: string;
    listingUrl: string;
    deliveryEmail: string;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedPackage(defaultPackage);
      setNiche(defaultNiche);
      setError(false);
      setSubmitted(null);
    }
  }, [open, defaultNiche, defaultPackage]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const pkg = ORDER_PACKAGES[selectedPackage];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanUrl = url.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanUrl || !cleanEmail.includes('@')) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted({
      dealerName: cleanName,
      packageLabel: pkg.label,
      verticalLabel: NICHES[niche].selectLabel,
      listingUrl: cleanUrl,
      deliveryEmail: cleanEmail,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>

        {referenceReelTitle && (
          <div className="modal-ref-pill">
            Style Reference: {referenceReelTitle}
          </div>
        )}

        <h3 id="modalTitle">{pkg.modalTitle}</h3>
        <p className="sub">{pkg.modalSub}</p>

        {submitted ? (
          <div className="modal-confirm">
            <div className="modal-confirm-head">
              Request received — our studio producer has your listing queued.
            </div>
            <div className="modal-confirm-meta">
              <div>
                <strong>Dealership:</strong> {submitted.dealerName}
              </div>
              <div>
                <strong>Package:</strong> {submitted.packageLabel}
              </div>
              <div>
                <strong>Vertical:</strong> {submitted.verticalLabel}
              </div>
              <div>
                <strong>Listing:</strong> {submitted.listingUrl}
              </div>
              <div>
                <strong>Delivery Email:</strong> {submitted.deliveryEmail}
              </div>
              {referenceReelTitle && (
                <div>
                  <strong>Cut Reference:</strong> {referenceReelTitle}
                </div>
              )}
            </div>
            <p className="modal-confirm-note">
              Watch your inbox — we&apos;ll send your private photo drop link
              within 2 business hours and deliver your finished 9:16 + 4:5 MP4
              cuts within 48 hours.
            </p>
            <button
              type="button"
              className="btn btn-dark"
              onClick={onClose}
              style={{ marginTop: 12 }}
            >
              Back to Screening Room
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="mPackage">Select Package</label>
              <select
                id="mPackage"
                value={selectedPackage}
                onChange={(e) =>
                  setSelectedPackage(e.target.value as OrderPackageId)
                }
              >
                {ORDER_PACKAGE_LIST.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="mName">Dealership / Company Name</label>
              <input
                id="mName"
                type="text"
                placeholder="e.g. Harborline Marine"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="mNiche">Inventory Vertical</label>
              <select
                id="mNiche"
                value={niche}
                onChange={(e) => setNiche(e.target.value as NicheKey)}
              >
                {NICHE_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {NICHES[key].selectLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="mUrl">Live Listing or Inventory URL</label>
              <input
                id="mUrl"
                type="url"
                placeholder="https://yourdealership.com/inventory/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="mEmail">Work Email</label>
              <input
                id="mEmail"
                type="email"
                placeholder="you@dealership.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="modal-err">
                Please enter your dealership name, a valid work email, and a
                listing URL.
              </div>
            )}

            <button
              type="submit"
              className="btn btn-cobalt"
              style={{ marginTop: 4 }}
            >
              {pkg.submitText}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
