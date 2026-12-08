/**
 * Contract between the page and its dashboard modals.
 * Modals run in separate bundles: params go in via `openModal({ params })`,
 * results come back via `closeModal(result)`. No state is shared.
 */
import type { CarouselInput, CarouselItemInput } from './types.ts';

export const MODAL_IDS = {
  carouselForm: 'a7d55e80-a31f-4c46-acd9-d54a45fe168c',
  confirmDelete: 'a2579685-c8f0-485a-b267-ef455a7d4a24',
} as const;

export type FormMode = 'create' | 'edit';

export type CarouselFormParams = {
  mode: FormMode;
  values: CarouselInput;
  /** Titles of the OTHER carousels (for the unique-title check). */
  takenTitles: string[];
};
export type CarouselFormResult = { values: CarouselInput };

export type ItemFormParams = {
  mode: FormMode;
  values: CarouselItemInput;
  carouselTitle: string;
};

export type ConfirmDeleteParams = {
  title: string;
  message: string;
  confirmLabel: string;
};
/** `true` when confirmed; the modal closes with no data when cancelled. */
export type ConfirmDeleteResult = true;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMode(value: unknown): value is FormMode {
  return value === 'create' || value === 'edit';
}

export function parseCarouselInput(value: unknown): CarouselInput | null {
  if (!isRecord(value)) return null;
  const { title, isActive, autoplay, interval } = value;
  if (
    typeof title !== 'string' ||
    typeof isActive !== 'boolean' ||
    typeof autoplay !== 'boolean' ||
    typeof interval !== 'number'
  ) {
    return null;
  }
  return { title, isActive, autoplay, interval };
}

export function parseCarouselFormParams(value: unknown): CarouselFormParams | null {
  if (!isRecord(value) || !isMode(value.mode) || !Array.isArray(value.takenTitles)) return null;
  const values = parseCarouselInput(value.values);
  if (!values) return null;
  const takenTitles = value.takenTitles.filter((t): t is string => typeof t === 'string');
  return { mode: value.mode, values, takenTitles };
}

export function parseConfirmDeleteParams(value: unknown): ConfirmDeleteParams | null {
  if (!isRecord(value)) return null;
  const { title, message, confirmLabel } = value;
  if (typeof title !== 'string' || typeof message !== 'string' || typeof confirmLabel !== 'string') return null;
  return { title, message, confirmLabel };
}

export function parseCarouselFormResult(value: unknown): CarouselFormResult | null {
  if (!isRecord(value)) return null;
  const values = parseCarouselInput(value.values);
  return values ? { values } : null;
}
