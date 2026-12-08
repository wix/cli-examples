/** Response of `GET /carousels/[id]/slides`, consumed by the site component. */

export interface Slide {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export type SlidesStatus = 'ok' | 'not-found' | 'inactive' | 'empty';

export interface SlidesResponse {
  status: SlidesStatus;
  title: string;
  autoplay: boolean;
  /** Seconds between slides (>= 1). */
  interval: number;
  /** Only active items, ordered by sortOrder. Empty unless status is 'ok'. */
  slides: Slide[];
}
