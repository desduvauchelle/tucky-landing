import { getImageProps } from 'next/image'
import { isOptimizableImage } from '@/lib/cms-image'

// `post.content` is handed to the SDK's BlogContent, which runs `marked.parse`
// on it, so it may be HTML, markdown, or a mix. In-body images are raw `<img>`
// tags pointing at multi-MB originals (a 3.8MB PNG is common). This rewrites
// each optimizable one to a `/_next/image` src + srcset, and leaves everything
// else (external hosts, svg, code) alone apart from lazy-loading hints.

export const CONTENT_IMAGE_SIZES = '(min-width: 768px) 768px, 100vw'

const NAMED_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

function decodeEntities(value: string): string {
	return value.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (match, dec, hex, name) => {
		if (dec) return String.fromCodePoint(Number(dec))
		if (hex) return String.fromCodePoint(parseInt(hex, 16))
		return NAMED_ENTITIES[String(name).toLowerCase()] ?? match
	})
}

function escapeAttr(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/\s*[\r\n]+\s*/g, ' ')
}

type Attr = { name: string; value: string | null }

const ATTR_RE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g

function parseAttrs(source: string): Attr[] {
	const attrs: Attr[] = []
	for (const m of source.matchAll(ATTR_RE)) {
		const raw = m[2] ?? m[3] ?? m[4]
		attrs.push({ name: m[1]!, value: raw === undefined ? null : decodeEntities(raw) })
	}
	return attrs
}

function serialize(attrs: Attr[]): string {
	const parts = attrs.map((a) => (a.value === null ? a.name : `${a.name}="${escapeAttr(a.value)}"`))
	return `<img ${parts.join(' ')}>`
}

function isSvg(src: string): boolean {
	return /\.svg(?:[?#].*)?$/i.test(src.trim())
}

function getAttr(attrs: Attr[], name: string): Attr | undefined {
	return attrs.find((a) => a.name.toLowerCase() === name)
}

function setAttr(attrs: Attr[], name: string, value: string) {
	const existing = getAttr(attrs, name)
	if (existing) existing.value = value
	else attrs.push({ name, value })
}

function rewriteImgTag(tag: string, attrSource: string): string {
	const attrs = parseAttrs(attrSource)
	// Already optimized (idempotence) — never touch.
	if (getAttr(attrs, 'srcset')) return tag
	const src = getAttr(attrs, 'src')?.value?.trim()
	if (!src) return tag

	const hasLoading = Boolean(getAttr(attrs, 'loading'))
	const hasDecoding = Boolean(getAttr(attrs, 'decoding'))

	if (!isOptimizableImage(src) || isSvg(src)) {
		// Not ours to proxy: only append the loading hints, byte-for-byte otherwise.
		const hints = `${hasLoading ? '' : ' loading="lazy"'}${hasDecoding ? '' : ' decoding="async"'}`
		if (!hints) return tag
		return tag.replace(/\s*\/?>$/, `${hints}${/\/>$/.test(tag) ? ' />' : '>'}`)
	}

	let optimized: { src?: string; srcSet?: string }
	try {
		// `fill` only so no width/height has to be invented; we keep just src + srcSet.
		optimized = getImageProps({
			src,
			alt: getAttr(attrs, 'alt')?.value ?? '',
			fill: true,
			sizes: CONTENT_IMAGE_SIZES,
		}).props
	} catch {
		return tag
	}
	if (!optimized.src || !optimized.srcSet) return tag

	setAttr(attrs, 'src', optimized.src)
	setAttr(attrs, 'srcset', optimized.srcSet)
	setAttr(attrs, 'sizes', CONTENT_IMAGE_SIZES)
	if (!hasLoading) setAttr(attrs, 'loading', 'lazy')
	if (!hasDecoding) setAttr(attrs, 'decoding', 'async')
	return serialize(attrs)
}

const HTML_IMG_RE = /<img\b((?:[^>"']|"[^"]*"|'[^']*')*?)\/?>/gi

// ![alt](url "title") — url may be <wrapped>; title in "" or ''.
const MD_IMG_RE =
	/!\[((?:[^\[\]\\]|\\.)*)\]\(\s*(<[^>\n]*>|[^\s)]+)(?:\s+(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'))?\s*\)/g

function unescapeMd(value: string): string {
	return value.replace(/\\([!-/:-@[-`{-~])/g, '$1')
}

function rewriteMarkdownImage(match: string, alt: string, rawUrl: string, dq?: string, sq?: string): string {
	const url = unescapeMd(rawUrl.startsWith('<') ? rawUrl.slice(1, -1) : rawUrl)
	if (!isOptimizableImage(url) || isSvg(url)) return match
	const attrs: Attr[] = [
		{ name: 'src', value: url },
		{ name: 'alt', value: decodeEntities(unescapeMd(alt)) },
	]
	const title = dq ?? sq
	if (title !== undefined) attrs.push({ name: 'title', value: decodeEntities(unescapeMd(title)) })
	const tag = serialize(attrs)
	return rewriteImgTag(tag, tag.slice('<img '.length, -1))
}

// Inline code, <pre> and <code> are never touched.
const PROTECTED_RE = /<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)/gi

function transformText(text: string): string {
	return text.replace(HTML_IMG_RE, (tag, attrSource: string) => rewriteImgTag(tag, attrSource)).replace(
		MD_IMG_RE,
		rewriteMarkdownImage,
	)
}

function transformOutsideInlineCode(text: string): string {
	let out = ''
	let last = 0
	for (const m of text.matchAll(PROTECTED_RE)) {
		out += transformText(text.slice(last, m.index))
		out += m[0]
		last = m.index + m[0].length
	}
	return out + transformText(text.slice(last))
}

export function optimizeContentImages(html: string): string {
	if (!html || !/<img\b|!\[/i.test(html)) return html

	// Pass 1: split off fenced code blocks line by line.
	const lines = html.split(/(?<=\n)/)
	let out = ''
	let buffer = ''
	let fence: { char: string; len: number } | null = null
	const flush = () => {
		out += transformOutsideInlineCode(buffer)
		buffer = ''
	}
	for (const line of lines) {
		if (!fence) {
			const open = /^ {0,3}(`{3,}|~{3,})/.exec(line)
			if (open) {
				flush()
				fence = { char: open[1]![0]!, len: open[1]!.length }
				out += line
			} else {
				buffer += line
			}
		} else {
			out += line
			const close = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line)
			if (close && close[1]![0] === fence.char && close[1]!.length >= fence.len) fence = null
		}
	}
	flush()
	return out
}
