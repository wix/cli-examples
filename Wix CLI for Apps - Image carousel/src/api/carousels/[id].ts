import type { APIRoute } from '@wix/custom-extensions/types';
import {
  CAROUSELS,
  CAROUSEL_ITEMS,
  assertUniqueTitle,
  db,
  failure,
  getCarouselRow,
  json,
  listItemRows,
  parseCarouselPatch,
  readBody,
  requireDashboardUser,
  requireId,
  toCarouselDto,
} from '../../lib/cms';

/** Updates carousel settings. Body: any of { title, isActive, autoplay, interval }. */
export const PATCH: APIRoute = async ({ request, params }) => {
  try {
    await requireDashboardUser();
    const id = requireId(params.id);
    const patch = parseCarouselPatch(await readBody(request));
    const current = await getCarouselRow(id);
    if (patch.title !== undefined) await assertUniqueTitle(patch.title, id);
    const updated = await db.update(CAROUSELS, { ...current, ...patch, _id: id });
    return json(toCarouselDto(updated));
  } catch (error) {
    return failure(error);
  }
};

/** Deletes a carousel together with all of its items. */
export const DELETE: APIRoute = async ({ params }) => {
  try {
    await requireDashboardUser();
    const id = requireId(params.id);
    await getCarouselRow(id);
    const children = await listItemRows(id);
    if (children.length > 0) {
      await db.bulkRemove(
        CAROUSEL_ITEMS,
        children.map((row) => row._id),
      );
    }
    await db.remove(CAROUSELS, id);
    return json({ ok: true });
  } catch (error) {
    return failure(error);
  }
};
