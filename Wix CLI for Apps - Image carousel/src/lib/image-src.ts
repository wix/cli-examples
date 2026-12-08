const WIX_IMAGE_URI = /^wix:image:\/\/v1\/([^/#?]+)/i;

/**
 * Turns a stored image value into a URL an <img> can render.
 * Wix media URIs (wix:image://v1/<id>/<name>#...) become static media URLs;
 * anything else is returned as is.
 */
export function toImageSrc(value: string): string {
  const v = value.trim();
  const match = WIX_IMAGE_URI.exec(v);
  return match ? `https://static.wixstatic.com/media/${match[1]}` : v;
}
