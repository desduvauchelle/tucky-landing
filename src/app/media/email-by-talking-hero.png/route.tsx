import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { SITE_URL } from '@/lib/sitemap-shared'
import { EmailByTalkingCard, EMAIL_CARD_SIZE } from '@/components/og/EmailByTalkingCard'

// Hero image for the blog post "Answer Email by Talking". Rendered once at build
// time by next/og from the mascot sheet and logo in /public, so the image lives
// on this site (served at /media/email-by-talking-hero.png).
export const dynamic = 'force-static'

const GLYPHS =
	"One-line reply. Fourth draft. reply_to_sam.txt Hi Sam, hope you're well!! Hey Sam, quick one... Thursday works. Thanks! Or hold a key and say it. tucky. Free Private Open source Mac tucky.ai-juicing.com"

async function loadGoogleFont(family: string, weight: number) {
	try {
		const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(GLYPHS)}`
		const css = await (await fetch(url)).text()
		const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
		if (!src) return null
		return await (await fetch(src)).arrayBuffer()
	} catch {
		return null
	}
}

async function publicAsDataUri(file: string, type: string) {
	try {
		const buf = await readFile(path.join(process.cwd(), 'public', file))
		return `data:${type};base64,${buf.toString('base64')}`
	} catch {
		return `${SITE_URL}/${file}`
	}
}

export async function GET() {
	const [mascot, logo, interBold, interXBold, monoRegular, monoBold] = await Promise.all([
		publicAsDataUri('mascot/tucky-poses.png', 'image/png'),
		publicAsDataUri('tucky.jpeg', 'image/jpeg'),
		loadGoogleFont('Inter', 700),
		loadGoogleFont('Inter', 800),
		loadGoogleFont('JetBrains+Mono', 400),
		loadGoogleFont('JetBrains+Mono', 700),
	])

	const fonts = [
		interBold && { name: 'Inter', data: interBold, weight: 700 as const, style: 'normal' as const },
		interXBold && { name: 'Inter', data: interXBold, weight: 800 as const, style: 'normal' as const },
		monoRegular && { name: 'JetBrains Mono', data: monoRegular, weight: 400 as const, style: 'normal' as const },
		monoBold && { name: 'JetBrains Mono', data: monoBold, weight: 700 as const, style: 'normal' as const },
	].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 400 | 700 | 800; style: 'normal' }[]

	return new ImageResponse(
		(
			<EmailByTalkingCard
				mascotSrc={mascot}
				logoSrc={logo}
				sans={interBold ? 'Inter' : undefined}
				mono={monoRegular ? 'JetBrains Mono' : undefined}
			/>
		),
		{ ...EMAIL_CARD_SIZE, fonts },
	)
}
