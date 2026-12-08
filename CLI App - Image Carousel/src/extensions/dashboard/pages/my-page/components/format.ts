import type { Carousel } from '../../../shared/types.ts';

export function autoplaySummary(carousel: Pick<Carousel, 'autoplay' | 'interval'>): string {
  return carousel.autoplay ? `Autoplay · ${carousel.interval}s` : 'Autoplay off';
}

export function pluralItems(count: number): string {
  return `${count} item${count === 1 ? '' : 's'}`;
}

export function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}
