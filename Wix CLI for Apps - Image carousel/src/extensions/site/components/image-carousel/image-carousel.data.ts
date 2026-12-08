import { useEffect, useState } from 'react';
import { httpClient } from '@wix/essentials';
import type { SlidesResponse } from '../../../../lib/slides-types';

const origin = new URL(import.meta.url).origin;
const basePath = import.meta.env.WIX_SERVER_BASE_PATH || '/';

/** Fetches the display settings and active slides of a carousel (public endpoint). */
export async function fetchSlides(carouselId: string, signal?: AbortSignal): Promise<SlidesResponse> {
  const url = `${origin}${basePath}carousels/${encodeURIComponent(carouselId)}/slides`;
  const res = await httpClient.fetchWithAuth(url, { signal });
  if (!res.ok) throw new Error(`Failed to load carousel (${res.status}).`);
  return (await res.json()) as SlidesResponse;
}

export type CarouselState =
  | { status: 'unselected' | 'loading' | 'error' }
  | { status: 'loaded'; data: SlidesResponse };

/** Loads the selected carousel; reloads whenever the selection changes. */
export function useCarousel(carouselId: string | undefined): CarouselState {
  const [state, setState] = useState<CarouselState>({ status: carouselId ? 'loading' : 'unselected' });

  useEffect(() => {
    if (!carouselId) {
      setState({ status: 'unselected' });
      return undefined;
    }
    const controller = new AbortController();
    setState({ status: 'loading' });
    fetchSlides(carouselId, controller.signal)
      .then((data) => setState({ status: 'loaded', data }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: 'error' });
      });
    return () => controller.abort();
  }, [carouselId]);

  return state;
}
