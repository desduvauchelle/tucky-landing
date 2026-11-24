import { describe, expect, it } from 'vitest'
import { optimizeContentImages } from '@/lib/optimize-content-images'

const BUCKET = 'https://storage.googleapis.com/rs-bucket-prod/tenants/echo-scribe-ai-juicing/public/'
const IMG = `${BUCKET}blog-assets/a/pic.png`

describe('optimizeContentImages', () => {
  it('rewrites an optimizable <img> and keeps the other attributes', () => {
    const out = optimizeContentImages(`<p><img src="${IMG}" alt="A pic" class="rounded" title="T" width="600" height="400" style="margin:0"></p>`)
    expect(out).toContain('src="/_next/image?url=')
    expect(out).toContain('srcset="/_next/image?url=')
    expect(out).toContain('sizes="(min-width: 768px) 768px, 100vw"')
    expect(out).toContain('loading="lazy"')
    expect(out).toContain('decoding="async"')
    for (const attr of ['alt="A pic"', 'class="rounded"', 'title="T"', 'width="600"', 'height="400"', 'style="margin:0"']) {
      expect(out).toContain(attr)
    }
    expect(out).not.toContain('\n')
    expect(out).not.toContain(`src="${IMG}"`)
  })

  it('escapes & in srcset and decodes then re-escapes attribute values', () => {
    const out = optimizeContentImages(`<img src="${IMG}" alt="Tom &amp; Jerry &quot;x&quot;">`)
    expect(out).toContain('alt="Tom &amp; Jerry &quot;x&quot;"')
    expect(out).toMatch(/srcset="[^"]*&amp;w=\d+&amp;q=75/)
    expect(out).not.toMatch(/srcset="[^"]*[^;]&w=/)
  })

  it('rewrites markdown images, with and without a title', () => {
    const out = optimizeContentImages(`Intro\n\n![Alt text](${IMG} "Nice title")\n\n![Plain](${IMG})`)
    expect(out).toContain('alt="Alt text"')
    expect(out).toContain('title="Nice title"')
    expect(out).toContain('alt="Plain"')
    expect(out.match(/<img /g)).toHaveLength(2)
    expect(out).not.toContain('![')
  })

  it('never touches fenced code, inline code, <pre> or <code>', () => {
    const md = [
      '```html', `<img src="${IMG}" alt="x">`, `![a](${IMG})`, '```', '',
      `Inline \`![a](${IMG})\` and \`<img src="${IMG}">\`.`, '',
      `<pre><code><img src="${IMG}"></code></pre>`, `<code><img src="${IMG}"></code>`,
    ].join('\n')
    expect(optimizeContentImages(md)).toBe(md)
  })

  it('leaves external hosts alone apart from loading hints, and svg too', () => {
    const external = optimizeContentImages('<img src="https://example.com/a.jpg" alt="e">')
    expect(external).toBe('<img src="https://example.com/a.jpg" alt="e" loading="lazy" decoding="async">')
    const svg = optimizeContentImages(`<img src="${BUCKET}logo.svg" alt="s" loading="eager"/>`)
    expect(svg).toBe(`<img src="${BUCKET}logo.svg" alt="s" loading="eager" decoding="async" />`)
    expect(optimizeContentImages('![e](https://example.com/a.jpg)')).toBe('![e](https://example.com/a.jpg)')
  })

  it('leaves a tag that already has a srcset alone, and is idempotent', () => {
    const existing = `<img src="${IMG}" srcset="${IMG} 1x" alt="x">`
    expect(optimizeContentImages(existing)).toBe(existing)
    const once = optimizeContentImages(`<img src="${IMG}" alt="x"> ![m](${IMG})`)
    expect(optimizeContentImages(once)).toBe(once)
  })

  it('returns content without images unchanged', () => {
    expect(optimizeContentImages('<p>No images</p>')).toBe('<p>No images</p>')
    expect(optimizeContentImages('')).toBe('')
  })
})
