import { dashboard } from '@wix/dashboard';
import {
  MODAL_IDS,
  parseCarouselFormResult,
  type CarouselFormParams,
  type CarouselFormResult,
  type ConfirmDeleteParams,
} from './modal-contract.ts';

/** Opens a dashboard modal and resolves with whatever it passed to `closeModal` (undefined if cancelled). */
async function openAndWait(modalId: string, params: Record<string, unknown>): Promise<unknown> {
  const { modalClosed } = await dashboard.openModal({ modalId, params });
  return modalClosed;
}

export async function openCarouselForm(params: CarouselFormParams): Promise<CarouselFormResult | null> {
  return parseCarouselFormResult(await openAndWait(MODAL_IDS.carouselForm, params));
}

export async function confirmDelete(params: ConfirmDeleteParams): Promise<boolean> {
  return (await openAndWait(MODAL_IDS.confirmDelete, params)) === true;
}
