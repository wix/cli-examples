/**
 * Domain types. They mirror the CMS collections defined in
 * src/extensions/backend/data-collections (carousels.ts / carousel-items.ts),
 * (the CMS field keys are used as-is).
 */

export interface Carousel {
  _id: string;
  title: string;
  isActive: boolean;
  autoplay: boolean;
  /** Slide duration in seconds (min 1). */
  interval: number;
}

export type CarouselInput = Omit<Carousel, '_id'>;

export interface CarouselItem {
  _id: string;
  /** Reference to the parent carousel `_id`. */
  carousel: string;
  title: string;
  /** Image picked from the Wix Media Manager (static media URL or wix:image:// URI). */
  image: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  /** 1-based position inside the carousel. */
  sortOrder: number;
  isActive: boolean;
}

export type CarouselItemInput = Omit<CarouselItem, '_id' | 'carousel' | 'sortOrder'>;

export type MoveDirection = 'up' | 'down';
