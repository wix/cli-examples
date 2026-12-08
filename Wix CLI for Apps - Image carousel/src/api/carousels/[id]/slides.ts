import type { APIRoute } from '@wix/custom-extensions/types';
import { items } from '@wix/data';
import { CAROUSELS, failure, json, listItemRows, requireId, toCarouselDto, toItemDto } from '../../../lib/cms';
import { toImageSrc } from '../../../lib/image-src';
import type { SlidesResponse } from '../../../lib/slides-types';

const reply = (body: SlidesResponse): Response => json(body);
const EMPTY: Omit<SlidesResponse, 'status'> = { title: '', autoplay: false, interval: 5, slides: [] };

/**
 * Public data for the site component: the carousel's display settings and its ACTIVE items,
 * in order. Inactive carousels and inactive items are never returned.
 */
export const GET: APIRoute = async ({ params }) => {
  try {
    const id = requireId(params.id);
    const row = await items.get(CAROUSELS, id);
    if (!row) return reply({ status: 'not-found', ...EMPTY });

    const carousel = toCarouselDto(row);
    const base = { title: carousel.title, autoplay: carousel.autoplay, interval: carousel.interval };
    if (!carousel.isActive) return reply({ status: 'inactive', ...base, slides: [] });

    const slides = (await listItemRows(id))
      .map(toItemDto)
      .filter((item) => item.isActive && item.image)
      .map((item) => ({
        _id: item._id,
        title: item.title,
        description: item.description,
        imageUrl: toImageSrc(item.image),
        buttonText: item.buttonText,
        buttonUrl: item.buttonUrl,
      }));

    return reply({ status: slides.length > 0 ? 'ok' : 'empty', ...base, slides });
  } catch (error) {
    return failure(error);
  }
};
