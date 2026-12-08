import type { APIRoute } from '@wix/custom-extensions/types';
import { items } from '@wix/data';
import {
  CAROUSEL_ITEMS,
  assertUniqueTitle,
  db,
  failure,
  json,
  listCarouselRows,
  parseCarouselPatch,
  readBody,
  requireDashboardUser,
  toCarouselDto,
  toItemDto,
  CAROUSELS,
} from '../lib/cms';

/**
 * Returns every carousel and every item (the dashboard groups them client-side).
 * Includes inactive content, so it is limited to signed-in users (dashboard, editor panel).
 * The site uses `carousels/[id]/slides`, which only returns active content.
 */
export const GET: APIRoute = async () => {
  try {
    await requireDashboardUser();
    const [carousels, carouselItems] = await Promise.all([
      listCarouselRows(),
      items.query(CAROUSEL_ITEMS).ascending('sortOrder').limit(1000).find(),
    ]);
    return json({ carousels: carousels.map(toCarouselDto), items: carouselItems.items.map(toItemDto) });
  } catch (error) {
    return failure(error);
  }
};

/** Creates a carousel. Body: { title, isActive, autoplay, interval }. */
export const POST: APIRoute = async ({ request }) => {
  try {
    await requireDashboardUser();
    const patch = parseCarouselPatch(await readBody(request));
    if (
      patch.title === undefined ||
      patch.isActive === undefined ||
      patch.autoplay === undefined ||
      patch.interval === undefined
    ) {
      return json({ error: 'title, isActive, autoplay and interval are required.' }, 400);
    }
    await assertUniqueTitle(patch.title);
    const created = await db.insert(CAROUSELS, {
      title: patch.title,
      isActive: patch.isActive,
      autoplay: patch.autoplay,
      interval: patch.interval,
    });
    return json(toCarouselDto(created), 201);
  } catch (error) {
    return failure(error);
  }
};
