import type { BlogCardProps as SdkBlogCardProps } from '@growth-engine/sdk-client/components'
import { BlogCard } from '@/components/blog/BlogCard'

interface RelatedArticlesProps {
	/** Already ranked and selected (getRelatedPosts + withCoveragePost). Rendered in the given order. */
	posts: Omit<SdkBlogCardProps, 'locale' | 'localePrefix'>[]
	locale: string
	localePrefix?: string
	heading: string
}

// Port of the SDK's RelatedArticles minus its booking CTA (this site passes
// none), rendering through the local BlogCard so thumbnails are optimized.
export function RelatedArticles({ posts, locale, localePrefix, heading }: RelatedArticlesProps) {
	if (posts.length === 0) return null
	const columns = posts.length >= 4 ? 'lg:grid-cols-4' : 'md:grid-cols-3'
	const sizes =
		posts.length >= 4
			? '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
			: '(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw'

	return (
		<aside aria-label={heading} className="mt-16">
			<h2 className="text-2xl font-bold mb-6">{heading}</h2>
			<div className={`grid grid-cols-1 sm:grid-cols-2 ${columns} gap-6`}>
				{posts.map((post) => (
					<BlogCard
						key={post.slug}
						{...post}
						locale={locale}
						{...(localePrefix !== undefined ? { localePrefix } : {})}
						sizes={sizes}
						headingLevel="h3"
					/>
				))}
			</div>
		</aside>
	)
}
