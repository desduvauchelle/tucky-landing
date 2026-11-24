import { describe, expect, it } from 'vitest'
import { isOptimizableImage, usableImageUrl } from '@/lib/cms-image'

const BUCKET = 'https://storage.googleapis.com/rs-bucket-prod/tenants/echo-scribe-ai-juicing/public/'

describe('usableImageUrl', () => {
  it('accepts root-relative and absolute http(s) URLs, trimmed', () => {
    expect(usableImageUrl('/img/a.png')).toBe('/img/a.png')
    expect(usableImageUrl('  https://example.com/a.jpg ')).toBe('https://example.com/a.jpg')
    expect(usableImageUrl('http://example.com/a.jpg')).toBe('http://example.com/a.jpg')
  })

  it('rejects junk that next/image would throw on', () => {
    expect(usableImageUrl('null (no hero image)')).toBeNull()
    expect(usableImageUrl('//cdn.example.com/a.png')).toBeNull()
    expect(usableImageUrl('ftp://example.com/a.png')).toBeNull()
    expect(usableImageUrl('data:image/png;base64,AAAA')).toBeNull()
    expect(usableImageUrl('relative/path.png')).toBeNull()
    expect(usableImageUrl('')).toBeNull()
    expect(usableImageUrl('   ')).toBeNull()
    expect(usableImageUrl(null)).toBeNull()
    expect(usableImageUrl(undefined)).toBeNull()
  })
})

describe('isOptimizableImage', () => {
  it('allows root-relative paths and the public tenant bucket only', () => {
    expect(isOptimizableImage('/videos/poster.jpg')).toBe(true)
    expect(isOptimizableImage(`${BUCKET}blog-assets/x/hero.png`)).toBe(true)
  })

  it('rejects other hosts, other bucket paths, protocol-relative and junk', () => {
    expect(isOptimizableImage('https://example.com/a.png')).toBe(false)
    expect(isOptimizableImage('https://storage.googleapis.com/other-bucket/a.png')).toBe(false)
    expect(isOptimizableImage('//storage.googleapis.com/rs-bucket-prod/a.png')).toBe(false)
    expect(isOptimizableImage('null (no hero image)')).toBe(false)
    expect(isOptimizableImage(null)).toBe(false)
  })
})
