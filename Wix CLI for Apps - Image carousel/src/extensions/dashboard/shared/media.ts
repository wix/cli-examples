import { dashboard } from '@wix/dashboard';

export { toImageSrc } from '../../../lib/image-src.ts';

/**
 * Opens the Wix Media Manager so the user can pick (or upload) a single image.
 * Must be called from the page, not from a dashboard modal. Resolves with the image URL,
 * or null if the user closed the manager without picking.
 */
export async function pickImageFromMediaManager(): Promise<string | null> {
  const response = await dashboard.openMediaManager({ category: 'IMAGE', multiSelect: false });
  const url = response?.items?.[0]?.url;
  return url ? url : null;
}
