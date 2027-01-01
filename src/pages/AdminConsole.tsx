import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import { NotFoundPage } from './NotFoundPage';
import {
  ORDER_STATUS_META,
  VEHICLE_LABELS,
  formatDueLabel,
  formatShortDate,
  type FileKind,
  type OrderFileRecord,
  type OrderRecord,
  type OrderStatus,
  type OrgSummary,
  type RevisionRecord,
} from '../lib/portal-types';

type AdminTab = 'queue' | 'clients';

function sanitizeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function AdminConsole() {
  const { configured, loading, user, profile, isAdmin, signOut } = useAuth();
  const [tab, setTab] = useState<AdminTab>('queue');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [clients, setClients] = useState<OrgSummary[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);

  // Order detail drawer
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [orderFiles, setOrderFiles] = useState<OrderFileRecord[]>([]);
  const [revisions, setRevisions] = useState<RevisionRecord[]>([]);
  const [reply, setReply] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    if (!supabase || !isAdmin) return;
    const [{ data: ordData }, { data: orgData }] = await Promise.all([
      supabase
        .from('orders')
        .select('*, organizations(name, niche)')
        .order('due_at', { ascending: true }),
      supabase.rpc('admin_org_summaries'),
    ]);
    setOrders((ordData as OrderRecord[]) ?? []);
    setClients((orgData as OrgSummary[]) ?? []);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      loadAll();
    }
  }, [isAdmin, loadAll]);

  const openOrder = useCallback(async (order: OrderRecord) => {
    if (!supabase) return;
    setSelectedOrder(order);
    setNotice(null);
    setErrorMsg(null);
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

    const rows = (fData as OrderFileRecord[]) ?? [];
    const signed = await Promise.all(
      rows.map(async (f) => {
        const { data } = await supabase!.storage
          .from(f.bucket)
          .createSignedUrl(f.storage_path, 3600);
        return { ...f, signedUrl: data?.signedUrl };
      })
    );
    setOrderFiles(signed);
    setRevisions((rData as RevisionRecord[]) ?? []);
  }, []);

  // Hard gate: random visitors / non-admin clients ALWAYS see a neutral 404.
  // Never reveal that this route is a studio admin console.
  if (loading) {
    return (
      <div className="auth-page">
        <p className="portal-sub">Loading...</p>
      </div>
    );
  }
  if (!configured || !user || !isAdmin) {
    return <NotFoundPage />;
  }

  const counts = {
    open: orders.filter((o) => o.status !== 'approved').length,
    new: orders.filter((o) => o.status === 'new').length,
    editing: orders.filter((o) => o.status === 'editing').length,
    review: orders.filter((o) => o.status === 'ready_for_review').length,
    revisions: orders.filter((o) => o.status === 'revisions').length,
    approved: orders.filter((o) => o.status === 'approved').length,
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const dealerName = o.organizations?.name?.toLowerCase() ?? '';
    return (
      o.title.toLowerCase().includes(q) ||
      dealerName.includes(q) ||
      String(o.order_number).includes(q)
    );
  });

  const handleStatusChange = async (status: OrderStatus) => {
    if (!supabase || !selectedOrder) return;
    setBusy(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', selectedOrder.id);
      if (error) throw error;
      setSelectedOrder({ ...selectedOrder, status });
      setNotice(`Status updated to ${ORDER_STATUS_META[status].label}.`);
      await loadAll();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Status update failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadDeliverable = async (kind: FileKind, file: File | null) => {
    if (!supabase || !selectedOrder || !file) return;
    setBusy(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const safe = sanitizeName(file.name);
      const storagePath = `${selectedOrder.org_id}/${selectedOrder.id}/${kind}_${Date.now()}_${safe}`;
      const { error: upErr } = await supabase.storage
        .from('final-reels')
        .upload(storagePath, file, { upsert: true });
      if (upErr) throw upErr;

      const { error: dbErr } = await supabase.from('order_files').insert({
        order_id: selectedOrder.id,
        org_id: selectedOrder.org_id,
        kind,
        bucket: 'final-reels',
        storage_path: storagePath,
        filename: file.name,
        size_bytes: file.size,
        uploaded_by: profile?.id ?? null,
      });
      if (dbErr) throw dbErr;

      if (kind === 'final_9x16' && selectedOrder.status !== 'ready_for_review') {
        await supabase
          .from('orders')
          .update({ status: 'ready_for_review' })
          .eq('id', selectedOrder.id);
      }

      setNotice(`Uploaded ${file.name}.`);
      await openOrder({
        ...selectedOrder,
        status:
          kind === 'final_9x16' ? 'ready_for_review' : selectedOrder.status,
      });
      await loadAll();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !selectedOrder || !reply.trim()) return;
    setBusy(true);
    try {
      const { error } = await supabase.from('revisions').insert({
        order_id: selectedOrder.id,
        org_id: selectedOrder.org_id,
        author_id: profile?.id ?? null,
        author_role: 'admin',
        author_label: 'ShotToReel Studio',
        message: reply.trim(),
      });
      if (error) throw error;
      setReply('');
      await openOrder(selectedOrder);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not send reply.');
    } finally {
      setBusy(false);
    }
  };

  const handleGrantCredits = async (orgId: string, delta: number, reason: string) => {
    if (!supabase) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      const { error } = await supabase.rpc('admin_grant_credits', {
        p_org_id: orgId,
        p_delta: delta,
        p_reason: reason,
      });
      if (error) throw error;
      await loadAll();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Credit update failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleCopySpec = () => {
    if (!selectedOrder) return;
    const spec = {
      id: `order-${selectedOrder.order_number}`,
      niche: selectedOrder.vehicle_type,
      dealer: selectedOrder.organizations?.name ?? 'DEALERSHIP',
      title: selectedOrder.title,
      price: selectedOrder.price_text,
      notes: selectedOrder.notes,
      photos: orderFiles
        .filter((f) => f.kind === 'raw_photo')
        .map((f) => f.filename),
    };
    navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
    setNotice('Copied order JSON spec for shottoreel-motion-engine.');
  };

  const rawPhotos = orderFiles.filter((f) => f.kind === 'raw_photo');
  const reversedFiles = [...orderFiles].reverse();
  const final916 = reversedFiles.find((f) => f.kind === 'final_9x16');
  const final45 = reversedFiles.find((f) => f.kind === 'final_4x5');
  const poster = reversedFiles.find((f) => f.kind === 'poster');

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar portal-sidebar-dark">
        <Link to="/" className="portal-brand">
          <BrandMark size={26} variant="dark" />
          SHOTTOREEL
          <span className="portal-role-tag">Ops</span>
        </Link>

        <nav className="portal-nav" aria-label="Studio admin navigation">
          <button
            type="button"
            className={`portal-nav-btn${tab === 'queue' ? ' active' : ''}`}
            onClick={() => setTab('queue')}
          >
            <span>Production Queue</span>
            <span className="portal-nav-count">{counts.open}</span>
          </button>
          <button
            type="button"
            className={`portal-nav-btn${tab === 'clients' ? ' active' : ''}`}
            onClick={() => setTab('clients')}
          >
            <span>Clients & Credits</span>
            <span className="portal-nav-count">{clients.length}</span>
          </button>
        </nav>

        <div className="portal-sidebar-foot">
          <Link to="/portal" className="portal-nav-btn">
            Client View
          </Link>
          <button type="button" className="portal-nav-btn" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="portal-main">
        {errorMsg && <div className="portal-alert portal-alert-error">{errorMsg}</div>}

        {tab === 'queue' && (
          <>
            <div className="portal-topbar">
              <div>
                <p className="portal-kicker">Studio Operations</p>
                <h1 className="portal-title">Production Queue</h1>
                <p className="portal-sub">
                  Download raw lot photos, update statuses, and deliver finished Reels.
                </p>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={loadAll}>
                Refresh Queue
              </button>
            </div>

            <div className="portal-kpi-row">
              <div className="portal-kpi">
                <p className="portal-kpi-label">New</p>
                <p className="portal-kpi-value">{counts.new}</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Editing</p>
                <p className="portal-kpi-value cobalt">{counts.editing}</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Awaiting Review</p>
                <p className="portal-kpi-value">{counts.review}</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Revisions</p>
                <p className="portal-kpi-value">{counts.revisions}</p>
              </div>
              <div className="portal-kpi">
                <p className="portal-kpi-label">Approved</p>
                <p className="portal-kpi-value">{counts.approved}</p>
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
                      ['revisions', 'Revisions'],
                      ['ready_for_review', 'Review'],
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
                  placeholder="Search dealer, listing, or #"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {filteredOrders.length === 0 ? (
                <div className="portal-empty">
                  <h3>Queue is clear</h3>
                  <p>No orders match this filter right now.</p>
                </div>
              ) : (
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Dealership</th>
                        <th>Listing</th>
                        <th>Status</th>
                        <th>Due</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((ord) => {
                        const meta = ORDER_STATUS_META[ord.status];
                        return (
                          <tr key={ord.id} onClick={() => openOrder(ord)}>
                            <td className="portal-order-num">#{ord.order_number}</td>
                            <td>
                              <strong>{ord.organizations?.name ?? 'Dealer'}</strong>
                            </td>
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
                            <td>{formatDueLabel(ord.due_at)}</td>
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

        {tab === 'clients' && (
          <>
            <div className="portal-topbar">
              <div>
                <p className="portal-kicker">Accounts</p>
                <h1 className="portal-title">Clients & Credits</h1>
                <p className="portal-sub">
                  Grant reel packs after payment or add bonus free sample credits.
                </p>
              </div>
            </div>

            <div className="portal-surface">
              <div className="portal-table-wrap">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Dealership</th>
                      <th>Primary Email</th>
                      <th>Orders</th>
                      <th>Credits</th>
                      <th>Grant Credits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((cl) => (
                      <tr key={cl.id} style={{ cursor: 'default' }}>
                        <td>
                          <p className="portal-order-title">{cl.name}</p>
                          <p className="portal-order-sub">
                            {VEHICLE_LABELS[cl.niche]}
                          </p>
                        </td>
                        <td>{cl.primary_email || '—'}</td>
                        <td>{cl.order_count}</td>
                        <td>
                          <strong
                            style={{
                              fontFamily: 'var(--font-mono)',
                              color: cl.credit_balance > 0 ? '#1d5bff' : '#991b1b',
                            }}
                          >
                            {cl.credit_balance}
                          </strong>
                        </td>
                        <td>
                          <div className="portal-credit-actions">
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              disabled={busy}
                              onClick={() =>
                                handleGrantCredits(cl.id, 1, 'Admin bonus reel')
                              }
                            >
                              +1
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              disabled={busy}
                              onClick={() =>
                                handleGrantCredits(cl.id, 10, '10-Pack purchase ($750)')
                              }
                            >
                              +10
                            </button>
                            <button
                              type="button"
                              className="btn btn-cobalt btn-sm"
                              disabled={busy}
                              onClick={() =>
                                handleGrantCredits(cl.id, 25, '25-Pack purchase ($1,500)')
                              }
                            >
                              +25
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
                  #{selectedOrder.order_number} ·{' '}
                  {selectedOrder.organizations?.name ?? 'Dealer'}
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
              {notice && <div className="portal-alert portal-alert-ok">{notice}</div>}
              {errorMsg && (
                <div className="portal-alert portal-alert-error">{errorMsg}</div>
              )}

              <div>
                <p className="portal-section-label">Order Status & Engine Spec</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <select
                    className="portal-select"
                    style={{ maxWidth: 220 }}
                    value={selectedOrder.status}
                    disabled={busy}
                    onChange={(e) =>
                      handleStatusChange(e.target.value as OrderStatus)
                    }
                  >
                    {(Object.keys(ORDER_STATUS_META) as OrderStatus[]).map((st) => (
                      <option key={st} value={st}>
                        {ORDER_STATUS_META[st].label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleCopySpec}
                  >
                    Copy JSON Spec
                  </button>
                </div>
              </div>

              <div>
                <p className="portal-section-label">Deliverables Upload</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                  <label className="btn btn-cobalt btn-sm" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                    {final916 ? 'Replace 9:16 MP4' : 'Upload 9:16 MP4'}
                    <input
                      type="file"
                      accept="video/mp4,video/*"
                      hidden
                      onChange={(e) =>
                        handleUploadDeliverable('final_9x16', e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                  <label className="btn btn-outline btn-sm" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                    {final45 ? 'Replace 4:5 MP4' : 'Upload 4:5 MP4'}
                    <input
                      type="file"
                      accept="video/mp4,video/*"
                      hidden
                      onChange={(e) =>
                        handleUploadDeliverable('final_4x5', e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                  <label className="btn btn-outline btn-sm" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                    {poster ? 'Replace Poster' : 'Upload Poster'}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) =>
                        handleUploadDeliverable('poster', e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                </div>
                {final916?.signedUrl && (
                  <div className="portal-video-stage" style={{ marginTop: 12 }}>
                    <video
                      className="portal-video-player"
                      src={final916.signedUrl}
                      poster={poster?.signedUrl}
                      controls
                      playsInline
                    />
                    <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.5 }}>
                      <strong style={{ color: '#0b1120' }}>Current 9:16 cut</strong>
                      <p style={{ margin: '4px 0 0' }}>{final916.filename}</p>
                      {final45 && <p style={{ margin: '8px 0 0' }}>4:5: {final45.filename}</p>}
                    </div>
                  </div>
                )}
              </div>

              {selectedOrder.notes && (
                <div>
                  <p className="portal-section-label">Client Brief</p>
                  <p style={{ margin: 0, fontSize: 14, color: '#334155', lineHeight: 1.5 }}>
                    {selectedOrder.price_text ? `${selectedOrder.price_text} — ` : ''}
                    {selectedOrder.notes}
                  </p>
                </div>
              )}

              <div>
                <p className="portal-section-label">
                  Client Raw Photos ({rawPhotos.length})
                </p>
                {rawPhotos.length === 0 ? (
                  <p style={{ fontSize: 13.5, color: '#64748b', margin: 0 }}>
                    No photos uploaded yet.
                  </p>
                ) : (
                  <div className="portal-photo-grid">
                    {rawPhotos.map((p) => (
                      <a
                        key={p.id}
                        className="portal-photo-tile"
                        href={p.signedUrl}
                        download={p.filename}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.signedUrl && <img src={p.signedUrl} alt={p.filename} />}
                        <span>{p.filename}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="portal-section-label">Client Messages & Revisions</p>
                {revisions.length > 0 && (
                  <div className="portal-revision-list" style={{ marginBottom: 12 }}>
                    {revisions.map((r) => (
                      <div
                        key={r.id}
                        className={`portal-revision-item${r.author_role === 'admin' ? ' admin' : ''}`}
                      >
                        <div className="portal-revision-meta">
                          <strong>{r.author_label || r.author_role}</strong>
                          <span>{formatShortDate(r.created_at)}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: 13.5 }}>{r.message}</p>
                      </div>
                    ))}
                  </div>
                )}
                <form onSubmit={handleReply} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <textarea
                    className="portal-textarea"
                    placeholder="Send a quick studio update to the client..."
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    required
                  />
                  <div>
                    <button type="submit" className="btn btn-cobalt btn-sm" disabled={busy}>
                      Post Studio Update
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
