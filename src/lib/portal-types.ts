import type { NicheKey } from '../data/niches';

export type OrderStatus =
  | 'new'
  | 'editing'
  | 'ready_for_review'
  | 'revisions'
  | 'approved';

export type FileKind = 'raw_photo' | 'final_9x16' | 'final_4x5' | 'poster';

export interface Organization {
  id: string;
  name: string;
  niche: NicheKey;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  org_id: string;
  role: 'client' | 'admin';
  created_at: string;
}

export interface OrderRecord {
  id: string;
  order_number: number;
  org_id: string;
  created_by: string | null;
  status: OrderStatus;
  vehicle_type: NicheKey;
  title: string;
  price_text: string;
  notes: string;
  due_at: string;
  created_at: string;
  updated_at: string;
  organizations?: { name: string; niche: NicheKey } | null;
}

export interface OrderFileRecord {
  id: string;
  order_id: string;
  org_id: string;
  kind: FileKind;
  bucket: 'raw-uploads' | 'final-reels';
  storage_path: string;
  filename: string;
  size_bytes: number;
  created_at: string;
  signedUrl?: string;
}

export interface RevisionRecord {
  id: string;
  order_id: string;
  org_id: string;
  author_id: string | null;
  author_role: 'client' | 'admin';
  author_label: string;
  message: string;
  created_at: string;
}

export interface CreditEntry {
  id: string;
  org_id: string;
  delta: number;
  reason: string;
  order_id: string | null;
  created_at: string;
}

export interface OrgSummary {
  id: string;
  name: string;
  niche: NicheKey;
  credit_balance: number;
  order_count: number;
  primary_email: string;
  created_at: string;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; tone: 'new' | 'editing' | 'review' | 'revisions' | 'approved' }
> = {
  new: { label: 'New', tone: 'new' },
  editing: { label: 'Editing', tone: 'editing' },
  ready_for_review: { label: 'Ready to Review', tone: 'review' },
  revisions: { label: 'Revisions', tone: 'revisions' },
  approved: { label: 'Approved', tone: 'approved' },
};

export const VEHICLE_LABELS: Record<NicheKey, string> = {
  boats: 'Boats & Marine',
  'golf-carts': 'Golf Carts / LSV',
  powersports: 'Powersports / UTV',
  rvs: 'RVs & Camper Vans',
  tractors: 'Compact Tractors',
};

export function formatDueLabel(iso: string): string {
  const diffMs = new Date(iso).getTime() - Date.now();
  const hours = Math.round(diffMs / (1000 * 60 * 60));
  if (hours < 0) return `${Math.abs(hours)}h overdue`;
  if (hours === 0) return 'Due now';
  if (hours < 48) return `${hours}h left`;
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatFileSize(bytes: number): string {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
