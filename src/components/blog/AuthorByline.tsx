import Link from 'next/link'
import type { BlogAuthor } from '@growth-engine/sdk-client'
import { localizedPath } from '@/lib/i18n-utils'
import { usableImageUrl } from '@/lib/cms-image'
import { CmsImage } from '@/components/blog/CmsImage'

interface AuthorBylineProps {
	author: BlogAuthor
	locale: string
}

export function AuthorByline({ author, locale }: AuthorBylineProps) {
	const avatar = usableImageUrl(author.avatarUrl)
	return (
		<Link
			href={localizedPath(`/blog/authors/${author.slug}`, locale)}
			className="inline-flex items-center gap-2 text-sm text-base-content/70 hover:text-primary transition-colors"
			rel="author"
		>
			{avatar ? (
				<CmsImage
					src={avatar}
					alt=""
					width={32}
					height={32}
					className="w-8 h-8 rounded-full object-cover"
				/>
			) : (
				<span className="w-8 h-8 rounded-full bg-base-300 flex items-center justify-center text-xs font-semibold text-base-content/80">
					{author.name.charAt(0).toUpperCase()}
				</span>
			)}
			<span>{author.name}</span>
		</Link>
	)
}
