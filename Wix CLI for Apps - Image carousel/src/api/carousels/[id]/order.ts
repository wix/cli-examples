import type { APIRoute } from '@wix/custom-extensions/types';
import {
  HttpError,
  applyOrder,
  failure,
  getCarouselRow,
  json,
  listItemRows,
  readBody,
  requireDashboardUser,
  requireId,
} from '../../../lib/cms';

/** Persists the order of a carousel's items. Body: { orderedIds: string[] } (item ids, first to last). */
export const PUT: APIRoute = async ({ request, params }) => {
  try {
    await requireDashboardUser();
    const carouselId = requireId(params.id);
    const { orderedIds } = await readBody(request);
    if (!Array.isArray(orderedIds) || !orderedIds.every((id): id is string => typeof id === 'string')) {
      throw new HttpError(400, 'orderedIds must be a list of item ids.');
    }
    await getCarouselRow(carouselId);
    const rows = await listItemRows(carouselId);
    const byId = new Map(rows.map((row) => [row._id, row]));
    if (orderedIds.some((id) => !byId.has(id))) {
      throw new HttpError(400, 'Some items do not belong to this carousel.');
    }
    const listed = new Set(orderedIds);
    const ordered = [
      ...orderedIds.flatMap((id) => byId.get(id) ?? []),
      ...rows.filter((row) => !listed.has(row._id)),
    ];
    await applyOrder(ordered);
    return json({ ok: true });
  } catch (error) {
    return failure(error);
  }
};
