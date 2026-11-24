import Image from 'next/image'
import type { ComponentProps } from 'react'
import { isOptimizableImage } from '@/lib/cms-image'

type CmsImageProps = Omit<ComponentProps<typeof Image>, 'src'> & { src: string }

/**
 * `next/image` for CMS-supplied URLs. Only our public bucket (and root-relative
 * paths) can be proxied; any other host is rendered as-is instead of erroring.
 * Callers guard with `usableImageUrl()` first.
 */
export function CmsImage({ src, alt, ...rest }: CmsImageProps) {
	return <Image src={src} alt={alt} unoptimized={!isOptimizableImage(src)} {...rest} />
}
