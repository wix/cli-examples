const HTTP_URL = /^https?:\/\//i;

/** Absolute http(s) URL, or a Wix media URI (wix:image://...). */
export function isValidImageUrl(value: string): boolean {
  const v = value.trim();
  if (v.startsWith('wix:image://')) return true;
  if (!HTTP_URL.test(v)) return false;
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
}

/** Absolute http(s)/mailto/tel URL, or a site-relative path / anchor. */
export function isValidLinkUrl(value: string): boolean {
  const v = value.trim();
  if (/^(mailto:|tel:)\S+$/i.test(v)) return true;
  if (/^[/#]\S*$/.test(v)) return true;
  if (!HTTP_URL.test(v)) return false;
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
}

export function validateCarouselTitle(title: string, takenTitles: readonly string[]): string | null {
  const t = title.trim();
  if (t.length === 0) return 'Enter a carousel title.';
  const normalized = t.toLowerCase();
  if (takenTitles.some((other) => other.trim().toLowerCase() === normalized)) {
    return 'A carousel with this title already exists.';
  }
  return null;
}

export function validateInterval(interval: number | null): string | null {
  if (interval === null || !Number.isFinite(interval)) return 'Enter a number of seconds.';
  if (interval < 1) return 'Slide duration must be at least 1 second.';
  return null;
}

export interface ItemFormErrors {
  title?: string;
  image?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export function validateItem(values: {
  title: string;
  image: string;
  buttonText: string;
  buttonUrl: string;
}): ItemFormErrors {
  const errors: ItemFormErrors = {};
  if (values.title.trim().length === 0) errors.title = 'Enter an item title.';
  if (values.image.trim().length === 0) errors.image = 'Upload an image.';
  else if (!isValidImageUrl(values.image)) errors.image = 'The image is not valid. Upload another image.';
  const url = values.buttonUrl.trim();
  if (url.length > 0) {
    if (!isValidLinkUrl(url)) errors.buttonUrl = 'Enter a valid URL (https://..., /path, mailto: or tel:).';
    if (values.buttonText.trim().length === 0) errors.buttonText = 'Add button text to use with the button URL.';
  }
  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.values(errors).some((e) => e !== undefined);
}
