/**
 * Data access layer for the Gallery Manager dashboard.
 *
 * Talks to the HTTP endpoints in `src/api`, which read and write the `carousels` and
 * `carousel-items` CMS collections (with elevated permissions, see `src/lib/cms.ts`).
 * The UI only uses the functions exported here.
 */
import { httpClient } from '@wix/essentials';
import type { Carousel, CarouselInput, CarouselItem, CarouselItemInput, MoveDirection } from './types.ts';

const origin = new URL(import.meta.url).origin;
const basePath = import.meta.env.WIX_SERVER_BASE_PATH || '/';
const endpoint = (path: string): string => `${origin}${basePath}${path}`;

/** Calls an endpoint and returns its JSON body; throws an Error carrying the server's message. */
async function call<T>(path: string, method: string, body?: unknown): Promise<T> {
  const res = await httpClient.fetchWithAuth(endpoint(path), {
    method,
    ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const payload: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      payload && typeof payload === 'object' && 'error' in payload && typeof payload.error === 'string'
        ? payload.error
        : 'Something went wrong. Please try again.';
    throw new Error(message);
  }
  return payload as T;
}

async function fetchAll(): Promise<{ carousels: Carousel[]; items: CarouselItem[] }> {
  return call('carousels', 'GET');
}

const itemsOf = (all: CarouselItem[], carouselId: string): CarouselItem[] =>
  all.filter((i) => i.carousel === carouselId).sort((a, b) => a.sortOrder - b.sortOrder);

export async function listCarousels(): Promise<Carousel[]> {
  return (await fetchAll()).carousels;
}

/** Number of items per carousel `_id`. */
export async function getItemCounts(): Promise<Record<string, number>> {
  const { items } = await fetchAll();
  const counts: Record<string, number> = {};
  for (const item of items) counts[item.carousel] = (counts[item.carousel] ?? 0) + 1;
  return counts;
}

export function createCarousel(input: CarouselInput): Promise<Carousel> {
  return call('carousels', 'POST', input);
}

export function updateCarousel(id: string, patch: Partial<CarouselInput>): Promise<Carousel> {
  return call(`carousels/${encodeURIComponent(id)}`, 'PATCH', patch);
}

/** Deletes the carousel and cascades to its items. */
export async function deleteCarousel(id: string): Promise<void> {
  await call(`carousels/${encodeURIComponent(id)}`, 'DELETE');
}

export async function listItems(carouselId: string): Promise<CarouselItem[]> {
  return itemsOf((await fetchAll()).items, carouselId);
}

/** Appends the item at the end of the carousel. */
export function createItem(carouselId: string, input: CarouselItemInput): Promise<CarouselItem> {
  return call(`carousels/${encodeURIComponent(carouselId)}/items`, 'POST', input);
}

export function updateItem(id: string, patch: Partial<CarouselItemInput>): Promise<CarouselItem> {
  return call(`carousel-items/${encodeURIComponent(id)}`, 'PATCH', patch);
}

export async function deleteItem(id: string): Promise<void> {
  await call(`carousel-items/${encodeURIComponent(id)}`, 'DELETE');
}

/** Persists a full ordering of the carousel's items (ids in the desired order). */
export async function reorderItems(carouselId: string, orderedIds: readonly string[]): Promise<void> {
  await call(`carousels/${encodeURIComponent(carouselId)}/order`, 'PUT', { orderedIds });
}

/** Moves an item one position up or down. */
export async function moveItem(id: string, direction: MoveDirection): Promise<void> {
  const { items } = await fetchAll();
  const current = items.find((i) => i._id === id);
  if (!current) throw new Error('Item not found.');
  const ordered = itemsOf(items, current.carousel).map((i) => i._id);
  const index = ordered.indexOf(id);
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= ordered.length) return;
  const [moved] = ordered.splice(index, 1);
  if (moved === undefined) return;
  ordered.splice(target, 0, moved);
  await reorderItems(current.carousel, ordered);
}
