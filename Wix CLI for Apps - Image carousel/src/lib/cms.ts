/**
 * Server-side helpers shared by the HTTP endpoints in src/api.
 * Everything that touches the `carousels` / `carousel-items` CMS collections lives here.
 */
import { items } from '@wix/data';
import { auth } from '@wix/essentials';
import { collectionIdSuffix as carouselsSuffix } from '../extensions/backend/data-collections/carousels';
import { collectionIdSuffix as carouselItemsSuffix } from '../extensions/backend/data-collections/carousel-items';

// Must match the namespace in wix.config.mjs / Dev Center (see README, Quick Start).
const NAMESPACE = '<YOUR_APP_NAMESPACE>';
export const CAROUSELS = `${NAMESPACE}/${carouselsSuffix}`;
export const CAROUSEL_ITEMS = `${NAMESPACE}/${carouselItemsSuffix}`;

const MAX_ITEMS = 1000;

// ---------------------------------------------------------------------------
// Shapes returned to the dashboard (mirror src/extensions/dashboard/shared/types.ts)
// ---------------------------------------------------------------------------

export interface CarouselDto {
  _id: string;
  title: string;
  isActive: boolean;
  autoplay: boolean;
  interval: number;
}

export interface CarouselItemDto {
  _id: string;
  carousel: string;
  title: string;
  image: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  sortOrder: number;
  isActive: boolean;
}

type Row = items.WixDataItem;

export function toCarouselDto(row: Row): CarouselDto {
  return {
    _id: String(row._id),
    title: String(row.title ?? ''),
    isActive: Boolean(row.isActive),
    autoplay: Boolean(row.autoplay),
    interval: typeof row.interval === 'number' ? row.interval : 5,
  };
}

/** A reference field comes back either as the referenced id or (when expanded) as the item. */
function referenceId(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && '_id' in value) return String((value as { _id: unknown })._id);
  return '';
}

export function toItemDto(row: Row): CarouselItemDto {
  return {
    _id: String(row._id),
    carousel: referenceId(row.carousel),
    title: String(row.title ?? ''),
    image: String(row.image ?? ''),
    description: String(row.description ?? ''),
    buttonText: String(row.buttonText ?? ''),
    buttonUrl: String(row.buttonUrl ?? ''),
    sortOrder: typeof row.sortOrder === 'number' ? row.sortOrder : 0,
    isActive: Boolean(row.isActive),
  };
}

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export const json = (body: unknown, status = 200): Response => Response.json(body, { status });

/** Turns anything thrown inside a handler into a JSON error response. */
export function failure(error: unknown): Response {
  if (error instanceof HttpError) return json({ error: error.message }, error.status);
  console.error(error);
  return json({ error: 'Something went wrong. Please try again.' }, 500);
}

/**
 * Write endpoints use elevated permissions (the collections only allow CMS editors to write),
 * so only a signed-in site user (e.g. the dashboard page) may call them.
 */
export async function requireDashboardUser(): Promise<void> {
  const info = await auth.getTokenInfo();
  if (info.subjectType !== 'USER') {
    throw new HttpError(403, 'Not allowed.');
  }
}

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body: unknown = await request.json();
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // fall through
  }
  throw new HttpError(400, 'Invalid request body.');
}

export function requireId(value: string | undefined): string {
  if (!value) throw new HttpError(400, 'Missing id.');
  return value;
}

// ---------------------------------------------------------------------------
// Input validation
// ---------------------------------------------------------------------------

const text = (value: unknown, field: string): string => {
  if (typeof value !== 'string') throw new HttpError(400, `${field} must be text.`);
  return value.trim();
};

const flag = (value: unknown, field: string): boolean => {
  if (typeof value !== 'boolean') throw new HttpError(400, `${field} must be true or false.`);
  return value;
};

export interface CarouselPatch {
  title?: string;
  isActive?: boolean;
  autoplay?: boolean;
  interval?: number;
}

export function parseCarouselPatch(body: Record<string, unknown>): CarouselPatch {
  const patch: CarouselPatch = {};
  if (body.title !== undefined) {
    const title = text(body.title, 'Title');
    if (!title) throw new HttpError(400, 'Title is required.');
    patch.title = title;
  }
  if (body.isActive !== undefined) patch.isActive = flag(body.isActive, 'Active');
  if (body.autoplay !== undefined) patch.autoplay = flag(body.autoplay, 'Autoplay');
  if (body.interval !== undefined) {
    const interval = body.interval;
    if (typeof interval !== 'number' || !Number.isFinite(interval) || interval < 1) {
      throw new HttpError(400, 'Slide duration must be at least 1 second.');
    }
    patch.interval = interval;
  }
  return patch;
}

export interface ItemPatch {
  title?: string;
  image?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  isActive?: boolean;
}

export function parseItemPatch(body: Record<string, unknown>): ItemPatch {
  const patch: ItemPatch = {};
  if (body.title !== undefined) {
    const title = text(body.title, 'Title');
    if (!title) throw new HttpError(400, 'Title is required.');
    patch.title = title;
  }
  if (body.image !== undefined) {
    const image = text(body.image, 'Image');
    if (!image) throw new HttpError(400, 'Image is required.');
    patch.image = image;
  }
  if (body.description !== undefined) patch.description = text(body.description, 'Description');
  if (body.buttonText !== undefined) patch.buttonText = text(body.buttonText, 'Button text');
  if (body.buttonUrl !== undefined) patch.buttonUrl = text(body.buttonUrl, 'Button URL');
  if (body.isActive !== undefined) patch.isActive = flag(body.isActive, 'Active');
  return patch;
}

// ---------------------------------------------------------------------------
// Data access
// ---------------------------------------------------------------------------

const insertItem = auth.elevate(items.insert);
const updateItem = auth.elevate(items.update);
const removeItem = auth.elevate(items.remove);
const bulkUpdateItems = auth.elevate(items.bulkUpdate);
const bulkRemoveItems = auth.elevate(items.bulkRemove);

export const db = {
  insert: insertItem,
  update: updateItem,
  remove: removeItem,
  bulkUpdate: bulkUpdateItems,
  bulkRemove: bulkRemoveItems,
};

export async function listCarouselRows(): Promise<Row[]> {
  return (await items.query(CAROUSELS).ascending('title').limit(MAX_ITEMS).find()).items;
}

export async function getCarouselRow(id: string): Promise<Row> {
  const row = await items.get(CAROUSELS, id);
  if (!row) throw new HttpError(404, 'Carousel not found.');
  return row;
}

export async function getItemRow(id: string): Promise<Row> {
  const row = await items.get(CAROUSEL_ITEMS, id);
  if (!row) throw new HttpError(404, 'Item not found.');
  return row;
}

/** All rows of one carousel, ordered by sortOrder. */
export async function listItemRows(carouselId: string): Promise<Row[]> {
  return (
    await items.query(CAROUSEL_ITEMS).eq('carousel', carouselId).ascending('sortOrder').limit(MAX_ITEMS).find()
  ).items;
}

export async function assertUniqueTitle(title: string, ignoreId?: string): Promise<void> {
  const normalized = title.trim().toLowerCase();
  const clash = (await listCarouselRows()).some(
    (row) => row._id !== ignoreId && String(row.title ?? '').trim().toLowerCase() === normalized,
  );
  if (clash) throw new HttpError(409, 'A carousel with this title already exists.');
}

/** Rewrites sortOrder to 1..n for the given ordering, touching only rows that changed. */
export async function applyOrder(ordered: readonly Row[]): Promise<void> {
  const changed = ordered
    .map((row, index) => ({ row, sortOrder: index + 1 }))
    .filter(({ row, sortOrder }) => row.sortOrder !== sortOrder)
    .map(({ row, sortOrder }) => ({ ...row, sortOrder }));
  if (changed.length > 0) await db.bulkUpdate(CAROUSEL_ITEMS, changed);
}

/**
 * Optional text fields are stored as "unset" instead of an empty string,
 * so URL-typed fields never receive an invalid empty value.
 */
export function withoutEmpty<T extends Record<string, unknown>>(values: T): Record<string, unknown> {
  return Object.fromEntries(Object.entries(values).filter(([, v]) => v !== ''));
}
