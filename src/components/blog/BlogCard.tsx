import Link from 'next/link'
import { localePrefix as getLocalePrefix } from '@/lib/i18n-utils'
import { usableImageUrl } from '@/lib/cms-image'
import { CmsImage } from '@/components/blog/CmsImage'

export interface BlogCardAuthor {
	name: string
	slug?: string
	avatarUrl?: string | null
}

export interface BlogCardProps {
	slug: string
	title: string
	content: string
	heroImageUrl: string | null
	seoDesc: string | null
	createdAt: Date | string
	locale: string
	localePrefix?: string
	author?: BlogCardAuthor | null
	/** Above-the-fold card: load immediately instead of lazily. */
	eager?: boolean
	/** `sizes` for the hero thumbnail. */
	sizes?: string
	/** Heading element for the title: `h3` when the card sits under an `h2`. */
	headingLevel?: 'h2' | 'h3'
}

// Same presentation as the SDK's BlogCard, but rendered on the server and with
// every image going through the Next optimizer (responsive, webp/avif).
export function BlogCard({
	slug,
	title,
	content,
	heroImageUrl,
	seoDesc,
	createdAt,
	locale,
	localePrefix,
	author,
	eager = false,
	sizes = '(min-width: 768px) 33vw, 100vw',
	headingLevel = 'h2',
}: BlogCardProps) {
	const Heading = headingLevel
	const date = new Date(createdAt)
	const preview = seoDesc ?? content.replace(/<[^>]*>/g, '').slice(0, 160) + '...'
	const prefix = localePrefix ?? getLocalePrefix(locale)
	const hero = usableImageUrl(heroImageUrl)
	const avatar = usableImageUrl(author?.avatarUrl)

	return (
		<article itemScope itemType="https://schema.org/BlogPosting">
			<Link href={`${prefix}/blog/${slug}`} className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow group">
				{hero && (
					<figure className="relative aspect-video overflow-hidden">
						<CmsImage
							src={hero}
							alt=""
							fill
							loading={eager ? 'eager' : 'lazy'}
							sizes={sizes}
							className="object-cover group-hover:scale-105 transition-transform duration-300"
						/>
					</figure>
				)}
				<div className="card-body">
					<time className="text-xs text-base-content/70" dateTime={date.toISOString()}>
						{date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
					</time>
					{author && (
						<div className="flex items-center gap-1.5 text-xs text-base-content/70">
							{avatar ? (
								<CmsImage
									src={avatar}
									alt=""
									width={20}
									height={20}
									className="w-5 h-5 rounded-full object-cover"
								/>
							) : (
								<span className="w-5 h-5 rounded-full bg-base-300 text-base-content/70 flex items-center justify-center text-[10px] font-semibold">
									{author.name.charAt(0).toUpperCase()}
								</span>
							)}
							<span>{author.name}</span>
						</div>
					)}
					<Heading className="card-title text-lg group-hover:text-primary transition-colors">{title}</Heading>
					<p className="text-sm text-base-content/70 line-clamp-3">{preview}</p>
				</div>
			</Link>
		</article>
	)
}
