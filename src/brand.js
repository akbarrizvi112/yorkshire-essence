/**
 * Yorkshire Essence — centralized brand configuration.
 *
 * Edit the values below to wire up real links and assets.
 * Nothing else in the app hard-codes these details.
 */

export const BRAND = {
  name: 'Yorkshire Essence',
  tagline: 'An Expression of Elegance.',

  // ⚠️ REPLACE with the brand's real Instagram profile URL when available.
  // The handle shown in the UI is derived from this URL automatically.
  social: {
    instagram: 'https://www.instagram.com/yorkshireessence/',
    // Add more official links here as they become available, e.g.:
    // tiktok: 'https://www.tiktok.com/@yorkshireessence',
    // email: 'mailto:hello@yorkshireessence.com',
  },
}

/**
 * Derive a display handle (e.g. "@yorkshireessence") from an Instagram URL.
 */
export function instagramHandle(url = BRAND.social.instagram) {
  try {
    const path = new URL(url).pathname.replace(/\/+$/, '')
    const handle = path.split('/').filter(Boolean).pop()
    return handle ? `@${handle}` : 'Instagram'
  } catch {
    return 'Instagram'
  }
}
