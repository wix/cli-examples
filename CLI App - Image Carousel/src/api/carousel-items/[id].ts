import type { APIRoute } from '@wix/custom-extensions/types';
import {
  CAROUSEL_ITEMS,
  applyOrder,
  db,
  failure,
  getItemRow,
  json,
  listItemRows,
  parseItemPatch,
  readBody,
  requireDashboardUser,
  requireId,
  toItemDto,
  withoutEmpty,
} from '../../lib/cms';

/** Updates an item. Body: any of { title, image, description, buttonText, buttonUrl, isActive }. */
export const PATCH: APIRoute = async ({ request, params }) => {
  try {
    await requireDashboardUser();
    const id = requireId(params.id);
    const patch = parseItemPatch(await readBody(request));
    const current = await getItemRow(id);
    const updated = await db.update(CAROUSEL_ITEMS, withoutEmpty({ ...current, ...patch, _id: id }) as { _id: string });
    return json(toItemDto(updated));
  } catch (error) {
    return failure(error);
  }
};

/** Deletes an item and closes the gap in the carousel's sort order. */
export const DELETE: APIRoute = async ({ params }) => {
  try {
    await requireDashboardUser();
    const id = requireId(params.id);
    const current = await getItemRow(id);
    await db.remove(CAROUSEL_ITEMS, id);
    const carouselId = toItemDto(current).carousel;
    if (carouselId) await applyOrder(await listItemRows(carouselId));
    return json({ ok: true });
  } catch (error) {
    return failure(error);
  }
};
