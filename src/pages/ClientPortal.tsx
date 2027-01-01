import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import type { NicheKey } from '../data/niches';
import {
  ORDER_STATUS_META,
  VEHICLE_LABELS,
  formatDueLabel,
  formatFileSize,
  formatShortDate,
  type CreditEntry,
  type OrderFileRecord,
  type OrderRecord,
  type OrderStatus,
  type RevisionRecord,
} from '../lib/portal-types';

type PortalTab = 'orders' | 'new' | 'credits';

function sanitizeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function ClientPortal() {
  const { configured, loading, user, profile, organization, signOut } = useAuth();
  const [tab, setTab] = useState<PortalTab>('orders');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [credits, setCredits] = useState<CreditEntry[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [search, setSearch] = useState('');

  // New order form state
  const [vehicleType, setVehicleType] = useState<NicheKey>('boats');
  const [title, setTitle] = useState('');
  const [priceText, setPriceText] = useState('');
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formOk, setFormOk] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Order detail drawer state
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [orderFiles, setOrderFiles] = useState<OrderFileRecord[]>([]);
  const [revisions, setRevisions] = useState<RevisionRecord[]>([]);
  const [revMsg, setRevMsg] = useState('');
  const [drawerBusy, setDrawerBusy] = useState(false);
  const [drawerNotice, setDrawerNotice] = useState<string | null>(null);

  const loadWorkspace = useCallback(async () => {
    if (!supabase || !profile) return;
    setDataLoading(true);
    const [{ data: ordData }, { data: credData }] = await Promise.all([
      supabase
        .from('orders')
        .select('*')
        .eq('org_id', profile.org_id)
        .order('created_at', { ascending: false }),
      supabase
        .from('credit_ledger')
        .select('*')
        .eq('org_id', profile.org_id)
        .order('created_at', { ascending: false }),
    ]);
    setOrders((ordData as OrderRecord[]) ?? []);
    setCredits((credData as CreditEntry[]) ?? []);
    setDataLoading(false);
  }, [profile]);

  useEffect(() => {
    if (profile) {
      setVehicleType(organization?.niche ?? 'boats');
      loadWorkspace();
    }
  }, [profile, organization?.niche, loadWorkspace]);

  const loadOrderDetail = useCallback(async (order: OrderRecord) => {
    if (!supabase) return;
    setSelectedOrder(order);
    setDrawerNotice(null);
    setOrderFiles([]);
    setRevisions([]);

    const [{ data: fData }, { data: rData }] = await Promise.all([
      supabase
        .from('order_files')
        .select('*')
        .eq('order_id', order.id)
        .order('created_at', { ascending: true }),
      supabase
        .from('revisions')
        .select('*')
        .eq('order_id', order.id)
        .order('created_at', { ascending: true }),
    ]);

    const rawFiles = (fData as OrderFileRecord[]) ?? [];
    const signed = await Promise.all(
      rawFiles.map(async (f) => {
        const { data } = await supabase!.storage
          .from(f.bucket)
          .createSignedUrl(f.storage_path, 3600);
        return { ...f, signedUrl: data?.signedUrl };
      })
    );
    setOrderFiles(signed);
    setRevisions((rData as RevisionRecord[]) ?? []);
  }, []);

  if (!configured || (!loading && !user)) {
    return <Navigate to="/login" replace />;
  }

  if (loading || !profile) {
    return (
      <div className="auth-page">
        <p className="portal-sub">Loading your studio portal...</p>
      </div>
    );
  }

  const creditBalance = credits.reduce((sum, entry) => sum + entry.delta, 0);
  const inProgressCount = orders.filter(
    (o) => o.status === 'new' || o.status === 'editing' || o.status === 'revisions'
  ).length;
  const readyCount = orders.filter((o) => o.status === 'ready_for_review').length;
  const approvedCount = orders.filter((o) => o.status === 'approved').length;

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      o.title.toLowerCase().includes(q) ||
      String(o.order_number).includes(q) ||
      o.price_text.toLowerCase().includes(q)
    );
  });

  const handleCreateOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setFormError(null);
    setFormOk(null);
    setSubmitting(true);

    try {
      const { data: orderData, error: rpcErr } = await supabase.rpc(
        'submit_reel_order',
        {
          p_vehicle_type: vehicleType,
          p_title: title.trim(),
          p_price_text: priceText.trim(),
          p_notes: notes.trim(),
        }
      );
      if (rpcErr) throw rpcErr;
      const newOrder = orderData as OrderRecord;

      for (const file of files) {
        const safe = sanitizeName(file.name);
        const storagePath = `${profile.org_id}/${newOrder.id}/${Date.now()}_${safe}`;
        const { error: upErr } = await supabase.storage
          .from('raw-uploads')
          .upload(storagePath, file, { upsert: true });
        if (upErr) throw upErr;

        const { error: dbErr } = await supabase.from('order_files').insert({
          order_id: newOrder.id,
          org_id: profile.org_id,
          kind: 'raw_photo',
          bucket: 'raw-uploads',
          storage_path: storagePath,
          filename: file.name,
          size_bytes: file.size,
          uploaded_by: profile.id,
        });
        if (dbErr) throw dbErr;
      }

      setTitle('');
      setPriceText('');
      setNotes('');
      setFiles([]);
      setFormOk(`Order #${newOrder.order_number} submitted. Delivery within 48 hours.`);
      await loadWorkspace();
      setTab('orders');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not submit order.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async () => {
    if (!supabase || !selectedOrder) return;
    setDrawerBusy(true);
    setDrawerNotice(null);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: 'approved' })
        .eq('id', selectedOrder.id);
      if (error) throw error;
      setSelectedOrder({ ...selectedOrder, status: 'approved' });
      setDrawerNotice('Approved. Your final downloads are unlocked below.');
      await loadWorkspace();
    } catch (err) {
      setDrawerNotice(err instanceof Error ? err.message : 'Could not approve.');
    } finally {
      setDrawerBusy(false);
    }
  };

  const handleRevisionSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !selectedOrder || !revMsg.trim()) return;
    setDrawerBusy(true);
    setDrawerNotice(null);
    try {
      const { error: revErr } = await supabase.from('revisions').insert({
        order_id: selectedOrder.id,
        org_id: profile.org_id,
        author_id: profile.id,
        author_role: 'client',
        author_label: profile.full_name || organization?.name || 'Client',
        message: revMsg.trim(),
      });
      if (revErr) throw revErr;

      if (selectedOrder.status === 'ready_for_review') {
        await supabase
          .from('orders')
          .update({ status: 'revisions' })
          .eq('id', selectedOrder.id);
        setSelectedOrder({ ...selectedOrder, status: 'revisions' });
      }
      setRevMsg('');
      await loadOrderDetail({
        ...selectedOrder,
        status:
          selectedOrder.status === 'ready_for_review'
            ? 'revisions'
            : selectedOrder.status,
      });
      await loadWorkspace();
    } catch (err) {
      setDrawerNotice(err instanceof Error ? err.message : 'Could not post note.');
    } finally {
      setDrawerBusy(false);
    }
  };

  const final916 = orderFiles.find((f) => f.kind === 'final_9x16');
  const final45 = orderFiles.find((f) => f.kind === 'final_4x5');
  const poster = orderFiles.find((f) => f.kind === 'poster');
  const rawPhotos = orderFiles.filter((f) => f.kind === 'raw_photo');

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar">
        <Link to="/" className="portal-brand">
          <BrandMark size={26} />
          SHOTTOREEL
        </Link>

        <div className="portal-org-card">
          <p className="portal-org-name">{organization?.name ?? 'Your Dealership'}</p>
          <p className="portal-org-meta">
            {creditBalance} reel credit{creditBalance === 1 ? '' : 's'} left
          </p>
        </div>

        <nav className="portal-nav" aria-label="Client portal navigation">
          <button
            type="button"
            className={`portal-nav-btn${tab === 'orders' ? ' active' : ''}`}
            onClick={() => setTab('orders')}
          >
            <span>Orders</span>
            <span className="portal-nav-count">{orders.length}</span>
          </button>
          <button
            type="button"
            className={`portal-nav-btn${tab === 'new' ? ' active' : ''}`}
            onClick={() => {
              setFormError(null);
              setFormOk(null);
              setTab('new');
            }}
          >
            <span>New Reel</span>
          </button>
          <button
            type="button"
            className={`portal-nav-btn${tab === 'credits' ? ' active' : ''}`}
            onClick={() => setTab('credits')}
          >
            <span>Credits</span>
            <span className="portal-nav-count">{creditBalance}</span>
          </button>
        </nav>

        <div className="portal-sidebar-foot">
          <Link to="/" className="portal-nav-btn">
            Back to site
          </Link>
          <button type="button" className="portal-nav-btn" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="portal-main">
        {tab === 'orders' && (
          <>
            <div className="portal-topbar">
              <div>
                <p className="portal-kicker">Client Portal</p>
                <h1 className="portal-title">Your Reels</h1>
                <p className="portal-sub">
                  Track edits, preview cuts with sound, and download approved files.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-cobalt"
                onClick={() => setTab('new')}
              >
                New Reel Request
              </button>
            </div>

            {formOk && <div className="portal-alert portal-alert-ok">{formOk}</div>}

            <div className="portal-kpi-row">
              <div className="portal-kpi">
                <p className="portal-kpi-label">Available Credits</p>
                <p className="portal-kpi-value cobalt">{creditBalance}</p>
                <p className="portal-kpi-hint">1 credit = 1 finished reel</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">In Production</p>
                <p className="portal-kpi-value">{inProgressCount}</p>
                <p className="portal-kpi-hint">48hr target turnaround</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Ready to Review</p>
                <p className="portal-kpi-value">{readyCount}</p>
                <p className="portal-kpi-hint">Waiting for your approval</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Approved</p>
                <p className="portal-kpi-value">{approvedCount}</p>
                <p className="portal-kpi-hint">Ready to post</p>
              </div>
            </div>

            <div className="portal-surface">
              <div className="portal-toolbar">
                <div className="portal-tabs">
                  {(
                    [
                      ['all', 'All'],
                      ['new', 'New'],
                      ['editing', 'Editing'],
                      ['ready_for_review', 'Ready'],
                      ['revisions', 'Revisions'],
                      ['approved', 'Approved'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`portal-tab${statusFilter === key ? ' active' : ''}`}
                      onClick={() => setStatusFilter(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  className="portal-search"
                  placeholder="Search listings or #"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {dataLoading ? (
                <div className="portal-empty">
                  <p>Loading orders...</p>
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="portal-empty">
                  <h3>No reels yet</h3>
                  <p>
                    Send 6 lot photos for your first listing and our studio will
                    deliver a finished 9:16 Meta ad in 48 hours.
                  </p>
                  <button
                    type="button"
                    className="btn btn-cobalt"
                    onClick={() => setTab('new')}
                  >
                    Submit First Reel
                  </button>
                </div>
              ) : (
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Listing</th>
                        <th>Status</th>
                        <th>Due</th>
                        <th>Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((ord) => {
                        const meta = ORDER_STATUS_META[ord.status];
                        return (
                          <tr key={ord.id} onClick={() => loadOrderDetail(ord)}>
                            <td className="portal-order-num">#{ord.order_number}</td>
                            <td>
                              <p className="portal-order-title">{ord.title}</p>
                              <p className="portal-order-sub">
                                {VEHICLE_LABELS[ord.vehicle_type]}
                                {ord.price_text ? ` · ${ord.price_text}` : ''}
                              </p>
                            </td>
                            <td>
                              <span className={`status-pill status-${meta.tone}`}>
                                {meta.label}
                              </span>
                            </td>
                            <td>{ord.status === 'approved' ? 'Delivered' : formatDueLabel(ord.due_at)}</td>
                            <td>{formatShortDate(ord.created_at)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'new' && (
          <>
            <div className="portal-topbar">
              <div>
                <p className="portal-kicker">New Request</p>
                <h1 className="portal-title">Send a Listing</h1>
                <p className="portal-sub">
                  Uses 1 reel credit ({creditBalance} remaining). Delivered in 48 hours.
                </p>
              </div>
            </div>

            {formError && <div className="portal-alert portal-alert-error">{formError}</div>}

            {creditBalance < 1 ? (
              <div className="portal-form-card">
                <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>
                  You are out of reel credits
                </h2>
                <p className="portal-sub" style={{ marginBottom: 18 }}>
                  Grab a Single ($95), 10-Pack ($750), or 25-Pack ($1,500) to keep
                  sending listings. Once confirmed, credits appear automatically in
                  your balance.
                </p>
                <button
                  type="button"
                  className="btn btn-cobalt"
                  onClick={() => setTab('credits')}
                >
                  View Credit Packs
                </button>
              </div>
            ) : (
              <form className="portal-form-card" onSubmit={handleCreateOrder}>
                <div className="portal-form-grid">
                  <div className="portal-field">
                    <label htmlFor="ord-type">Vehicle Category</label>
                    <select
                      id="ord-type"
                      className="portal-select"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value as NicheKey)}
                    >
                      {(Object.keys(VEHICLE_LABELS) as NicheKey[]).map((key) => (
                        <option key={key} value={key}>
                          {VEHICLE_LABELS[key]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="portal-field">
                    <label htmlFor="ord-price">Payment / Offer Headline</label>
                    <input
                      id="ord-price"
                      className="portal-input"
                      placeholder="$399/mo or $3,500 OFF"
                      value={priceText}
                      onChange={(e) => setPriceText(e.target.value)}
                    />
                  </div>

                  <div className="portal-field full">
                    <label htmlFor="ord-title">Unit Title / Model</label>
                    <input
                      id="ord-title"
                      className="portal-input"
                      placeholder="2027 Matte-Black 6-Seater Lifted LSV"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="portal-field full">
                    <label htmlFor="ord-notes">Editor Notes (optional)</label>
                    <textarea
                      id="ord-notes"
                      className="portal-textarea"
                      placeholder="Highlight lithium warranty, free local delivery, same-week water test, or any phone number/CTA preference."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <div className="portal-field full">
                    <label>Raw Lot Photos (up to 12 files, JPG/PNG/HEIC)</label>
                    <div
                      className="portal-dropzone"
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                    >
                      <p className="portal-dropzone-title">
                        Click to choose photos from your computer or phone
                      </p>
                      <p className="portal-dropzone-sub">
                        Send 4 to 8 angles for the best cut. Stored privately for your dealership.
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      hidden
                      onChange={(e) => {
                        const picked = Array.from(e.target.files ?? []);
                        setFiles((prev) => [...prev, ...picked].slice(0, 12));
                      }}
                    />
                    {files.length > 0 && (
                      <div className="portal-file-chips">
                        {files.map((f, idx) => (
                          <span key={`${f.name}-${idx}`} className="portal-file-chip">
                            {f.name} ({formatFileSize(f.size)})
                            <button
                              type="button"
                              aria-label={`Remove ${f.name}`}
                              onClick={() =>
                                setFiles((prev) => prev.filter((_, i) => i !== idx))
                              }
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginTop: 22,
                  }}
                >
                  <button
                    type="submit"
                    className="btn btn-cobalt"
                    disabled={submitting}
                  >
                    {submitting ? 'Uploading & Submitting...' : 'Submit Reel Order (1 Credit)'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setTab('orders')}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {tab === 'credits' && (
          <>
            <div className="portal-topbar">
              <div>
                <p className="portal-kicker">Balance & History</p>
                <h1 className="portal-title">Reel Credits</h1>
                <p className="portal-sub">
                  Pay per finished reel with zero monthly retainers. Credits never expire.
                </p>
              </div>
            </div>

            <div className="portal-kpi-row">
              <div className="portal-kpi">
                <p className="portal-kpi-label">Current Balance</p>
                <p className="portal-kpi-value cobalt">{creditBalance}</p>
                <p className="portal-kpi-hint">Available immediately</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Single Reel</p>
                <p className="portal-kpi-value">$95</p>
                <p className="portal-kpi-hint">1 finished 9:16 + 4:5 ad</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">10-Pack ($75/reel)</p>
                <p className="portal-kpi-value">$750</p>
                <p className="portal-kpi-hint">Most popular for active lots</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">25-Pack ($60/reel)</p>
                <p className="portal-kpi-value">$1,500</p>
                <p className="portal-kpi-hint">Best rate for multi-store groups</p>
              </div>
            </div>

            <div className="portal-surface">
              <div className="portal-toolbar">
                <strong style={{ fontSize: 13.5 }}>Credit Ledger</strong>
                <span style={{ fontSize: 12.5, color: '#64748b' }}>
                  Need more credits? Reply to your onboarding email or message ShotToReel.
                </span>
              </div>
              {credits.length === 0 ? (
                <div className="portal-empty">
                  <p>No credit entries yet.</p>
                </div>
              ) : (
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th style={{ textAlign: 'right' }}>Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {credits.map((entry) => (
                        <tr key={entry.id} style={{ cursor: 'default' }}>
                          <td>{formatShortDate(entry.created_at)}</td>
                          <td>{entry.reason}</td>
                          <td
                            style={{
                              textAlign: 'right',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 700,
                              color: entry.delta > 0 ? '#166534' : '#0b1120',
                            }}
                          >
                            {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {selectedOrder && (
        <div
          className="portal-drawer-backdrop"
          onClick={() => setSelectedOrder(null)}
        >
          <div className="portal-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="portal-drawer-head">
              <div>
                <p className="portal-kicker">
                  Order #{selectedOrder.order_number} ·{' '}
                  {VEHICLE_LABELS[selectedOrder.vehicle_type]}
                </p>
                <h2 className="portal-title" style={{ fontSize: 22 }}>
                  {selectedOrder.title}
                </h2>
              </div>
              <button
                type="button"
                className="portal-close-btn"
                aria-label="Close drawer"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
            </div>

            <div className="portal-drawer-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  className={`status-pill status-${ORDER_STATUS_META[selectedOrder.status].tone}`}
                >
                  {ORDER_STATUS_META[selectedOrder.status].label}
                </span>
                {selectedOrder.price_text && (
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: '#0b1120' }}>
                    {selectedOrder.price_text}
                  </span>
                )}
              </div>

              {drawerNotice && (
                <div className="portal-alert portal-alert-ok">{drawerNotice}</div>
              )}

              {final916?.signedUrl ? (
                <div>
                  <p className="portal-section-label">Finished Cut Preview</p>
                  <div className="portal-video-stage">
                    <video
                      className="portal-video-player"
                      src={final916.signedUrl}
                      poster={poster?.signedUrl}
                      controls
                      playsInline
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <p style={{ margin: 0, fontSize: 13.5, color: '#334155', lineHeight: 1.5 }}>
                        Watch your cut with sound. Approve to finalize, or send a note
                        below if you want any text, price, or timing tweaked.
                      </p>
                      {selectedOrder.status !== 'approved' && (
                        <button
                          type="button"
                          className="btn btn-cobalt btn-sm"
                          disabled={drawerBusy}
                          onClick={handleApprove}
                        >
                          Approve Final Cut
                        </button>
                      )}
                      <a
                        className="btn btn-outline btn-sm"
                        href={final916.signedUrl}
                        download={final916.filename}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Download 9:16 MP4
                      </a>
                      {final45?.signedUrl && (
                        <a
                          className="btn btn-outline btn-sm"
                          href={final45.signedUrl}
                          download={final45.filename}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Download 4:5 Feed MP4
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="portal-alert portal-alert-info" style={{ margin: 0 }}>
                  Our editors are working on this listing. Your 9:16 preview player
                  will appear right here as soon as the first cut is uploaded.
                </div>
              )}

              {selectedOrder.notes && (
                <div>
                  <p className="portal-section-label">Listing Notes</p>
                  <p style={{ margin: 0, fontSize: 14, color: '#334155', lineHeight: 1.55 }}>
                    {selectedOrder.notes}
                  </p>
                </div>
              )}

              {rawPhotos.length > 0 && (
                <div>
                  <p className="portal-section-label">
                    Uploaded Lot Photos ({rawPhotos.length})
                  </p>
                  <div className="portal-photo-grid">
                    {rawPhotos.map((p) => (
                      <a
                        key={p.id}
                        className="portal-photo-tile"
                        href={p.signedUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.signedUrl && <img src={p.signedUrl} alt={p.filename} />}
                        <span>{p.filename}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="portal-section-label">Notes & Revisions</p>
                {revisions.length > 0 && (
                  <div className="portal-revision-list" style={{ marginBottom: 12 }}>
                    {revisions.map((r) => (
                      <div
                        key={r.id}
                        className={`portal-revision-item${r.author_role === 'admin' ? ' admin' : ''}`}
                      >
                        <div className="portal-revision-meta">
                          <strong>
                            {r.author_role === 'admin'
                              ? 'ShotToReel Studio'
                              : r.author_label || 'You'}
                          </strong>
                          <span>{formatShortDate(r.created_at)}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45 }}>
                          {r.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                <form
                  onSubmit={handleRevisionSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <textarea
                    className="portal-textarea"
                    placeholder="Ask for a tweak (e.g. change monthly payment, swap opening shot, update phone number)..."
                    value={revMsg}
                    onChange={(e) => setRevMsg(e.target.value)}
                    required
                  />
                  <div>
                    <button
                      type="submit"
                      className="btn btn-outline btn-sm"
                      disabled={drawerBusy}
                    >
                      Send Revision Note
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
