'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { BlogSearch } from '@growth-engine/sdk-client/components'
import type { BlogListProps } from '@growth-engine/sdk-client/components'
import { BlogCard } from '@/components/blog/BlogCard'

const BLOG_POSTS_PER_PAGE = 9
// The grid is 1 / 2 / 3 columns (see the className below).
const CARD_SIZES = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
// First row of the first page is likely above the fold.
const EAGER_CARDS = 3

// Port of the SDK's BlogList with the local BlogCard, so every card image goes
// through the Next optimizer. Keep markup, classes and aria in sync with the SDK.
export function BlogList({
	posts,
	locale,
	localePrefix,
	translations,
	authors,
	page,
	paginationBasePath,
	postsPerPage,
	headingLevel,
}: BlogListProps & { headingLevel?: 'h2' | 'h3' }) {
	const perPage = postsPerPage ?? BLOG_POSTS_PER_PAGE
	const [search, setSearch] = useState('')
	const [clientPage, setClientPage] = useState(1)
	const searching = search.trim().length > 0
	const linkMode = paginationBasePath !== undefined && !searching
	const currentPage = linkMode ? Math.max(1, page ?? 1) : clientPage

	const authorMap = useMemo(() => {
		if (!authors) return null
		const map = new Map<string, (typeof authors)[number]>()
		for (const a of authors) map.set(a.id, a)
		return map
	}, [authors])

	const filtered = useMemo(() => {
		if (!search.trim()) return posts
		const q = search.toLowerCase()
		return posts.filter(
			(p) => p.title.toLowerCase().includes(q) || (p.seoDesc && p.seoDesc.toLowerCase().includes(q)),
		)
	}, [posts, search])

	const totalPages = Math.ceil(filtered.length / perPage)
	const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)
	const pageHref = (p: number) => (p <= 1 ? paginationBasePath! : `${paginationBasePath}/page/${p}`)

	return (
		<section aria-label="Blog posts">
			<BlogSearch
				value={search}
				onChange={(v) => {
					setSearch(v)
					setClientPage(1)
				}}
				placeholder={translations.searchPlaceholder}
			/>

			{paginated.length === 0 ? (
				<div className="text-center py-16 text-base-content/70">
					<p className="text-lg">{translations.noPostsMessage}</p>
					{search && (
						<button onClick={() => setSearch('')} className="btn btn-ghost btn-sm mt-2">
							{translations.clearSearchLabel}
						</button>
					)}
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{paginated.map((post, index) => {
						const author = authorMap && post.authorId ? (authorMap.get(post.authorId) ?? null) : null
						const cardAuthor = author
							? { name: author.name, slug: author.slug, avatarUrl: author.avatarUrl }
							: null
						return (
							<BlogCard
								key={post.slug}
								{...post}
								locale={locale}
								{...(localePrefix !== undefined ? { localePrefix } : {})}
								author={cardAuthor}
								eager={currentPage === 1 && index < EAGER_CARDS}
								sizes={CARD_SIZES}
								{...(headingLevel ? { headingLevel } : {})}
							/>
						)
					})}
				</div>
			)}

			{totalPages > 1 && (
				<div className="flex justify-center mt-8">
					<nav aria-label="Blog pagination" className="join">
						{linkMode ? (
							<>
								{currentPage > 1 ? (
									<Link
										className="join-item btn btn-sm"
										href={pageHref(currentPage - 1)}
										rel="prev"
										aria-label="Previous page"
									>
										«
									</Link>
								) : (
									<span className="join-item btn btn-sm btn-disabled" aria-disabled="true">
										«
									</span>
								)}
								{Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
									p === currentPage ? (
										<span key={p} className="join-item btn btn-sm btn-active" aria-current="page">
											{p}
										</span>
									) : (
										<Link key={p} className="join-item btn btn-sm" href={pageHref(p)} aria-label={`Page ${p}`}>
											{p}
										</Link>
									),
								)}
								{currentPage < totalPages ? (
									<Link
										className="join-item btn btn-sm"
										href={pageHref(currentPage + 1)}
										rel="next"
										aria-label="Next page"
									>
										»
									</Link>
								) : (
									<span className="join-item btn btn-sm btn-disabled" aria-disabled="true">
										»
									</span>
								)}
							</>
						) : (
							<>
								<button
									className="join-item btn btn-sm"
									disabled={clientPage <= 1}
									onClick={() => setClientPage(clientPage - 1)}
									aria-label="Previous page"
								>
									«
								</button>
								{Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
									<button
										key={p}
										className={`join-item btn btn-sm ${p === clientPage ? 'btn-active' : ''}`}
										onClick={() => setClientPage(p)}
										aria-label={`Page ${p}`}
										aria-current={p === clientPage ? 'page' : undefined}
									>
										{p}
									</button>
								))}
								<button
									className="join-item btn btn-sm"
									disabled={clientPage >= totalPages}
									onClick={() => setClientPage(clientPage + 1)}
									aria-label="Next page"
								>
									»
								</button>
							</>
						)}
					</nav>
				</div>
			)}
		</section>
	)
}
