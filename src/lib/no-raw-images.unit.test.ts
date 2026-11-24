import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

// Every image must go through next/image (the optimizer). opengraph-image.tsx
// is the one exception: Satori only renders a plain <img>.
const SRC = join(process.cwd(), 'src')
const ALLOWED = new Set(['app/opengraph-image.tsx'])

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const files = walk(SRC)
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => ({ path: relative(SRC, f), text: readFileSync(f, 'utf8') }))
  .filter((f) => !ALLOWED.has(f.path))

describe('image delivery guard', () => {
  it('scans the source tree', () => {
    expect(files.length).toBeGreaterThan(10)
  })

  it('has no raw <img in any component', () => {
    expect(files.filter((f) => /<img[\s>/]/.test(f.text)).map((f) => f.path)).toEqual([])
  })

  it('has no CSS background-image url() posters', () => {
    expect(files.filter((f) => /backgroundImage:\s*`?['"]?url\(/.test(f.text)).map((f) => f.path)).toEqual([])
  })

  it('does not import the SDK image-rendering components', () => {
    const offenders = files.filter((f) => {
      const imports = f.text.matchAll(/import\s*\{([^}]*)\}\s*from\s*'@growth-engine\/sdk-client\/components'/g)
      return [...imports].some((m) => /\b(BlogList|BlogCard|RelatedArticles|RelatedPosts)\b/.test(m[1]!))
    })
    expect(offenders.map((f) => f.path)).toEqual([])
  })
})
