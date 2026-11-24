// Safe in client and server components: no imports, no side effects.

/**
 * The only host/path `next.config.ts` lists in `images.remotePatterns`.
 * next/image throws for any other host unless the image is `unoptimized`.
 */
export const OPTIMIZABLE_IMAGE_PREFIX =
	'https://storage.googleapis.com/rs-bucket-prod/tenants/echo-scribe-ai-juicing/public/'

/**
 * Returns the trimmed URL if next/image can take it as `src` (root-relative, or a
 * valid absolute http(s) URL), otherwise null. Some CMS posts store the literal
 * text "null (no hero image)" in `heroImageUrl`; next/image THROWS on that.
 */
export function usableImageUrl(src: string | null | undefined): string | null {
	if (typeof src !== 'string') return null
	const value = src.trim()
	if (!value) return null
	if (value.startsWith('/')) return value.startsWith('//') ? null : value
	try {
		const url = new URL(value)
		return url.protocol === 'https:' || url.protocol === 'http:' ? value : null
	} catch {
		return null
	}
}

/** True when the image can go through the Next optimizer without `unoptimized`. */
export function isOptimizableImage(src: string | null | undefined): boolean {
	if (typeof src !== 'string') return false
	const value = src.trim()
	if (value.startsWith('/')) return !value.startsWith('//')
	return value.startsWith(OPTIMIZABLE_IMAGE_PREFIX)
}
