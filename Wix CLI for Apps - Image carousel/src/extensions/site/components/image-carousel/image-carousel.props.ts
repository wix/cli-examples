export type ImageCarouselProps = {
  id: string;
  className?: string;
  /** `_id` of the carousel (CMS collection `carousels`) to display. Chosen in the settings panel. */
  carouselId?: string;
};

export const defaultProps = {
  carouselId: '',
} as const satisfies Omit<ImageCarouselProps, 'id' | 'className'>;
