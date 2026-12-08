import type { APIRoute } from '@wix/custom-extensions/types';
import {
  CAROUSEL_ITEMS,
  HttpError,
  db,
  failure,
  getCarouselRow,
  json,
  listItemRows,
  parseItemPatch,
  readBody,
  requireDashboardUser,
  requireId,
  toItemDto,
  withoutEmpty,
} from '../../../lib/cms';

/** Appends an item to the carousel. Body: { title, image, description, buttonText, buttonUrl, isActive }. */
export const POST: APIRoute = async ({ request, params }) => {
  try {
    await requireDashboardUser();
    const carouselId = requireId(params.id);
    const input = parseItemPatch(await readBody(request));
    if (!input.title || !input.image || input.isActive === undefined) {
      throw new HttpError(400, 'title, image and isActive are required.');
    }
    await getCarouselRow(carouselId);
    const sortOrder = (await listItemRows(carouselId)).length + 1;
    const created = await db.insert(
      CAROUSEL_ITEMS,
      withoutEmpty({ ...input, carousel: carouselId, sortOrder }),
    );
    return json(toItemDto(created), 201);
  } catch (error) {
    return failure(error);
  }
};
