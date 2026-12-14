// Blog hero for "Answer Email by Talking" (1600x900), rendered by next/og.
// Brand: forest #123b2d, cream #fbf6ea, accent #37a477, mint #8fe0ba, amber #c7893c.
export const EMAIL_CARD_SIZE = { width: 1600, height: 900 }

const FOREST = '#123b2d'
const CREAM = '#fbf6ea'
const ACCENT = '#37a477'
const MINT = '#8fe0ba'
const AMBER = '#c7893c'
const INK = '#28342e'
const GREY = '#96968c'
const CORAL = '#e08b7b'

const DRAFTS = ["Hi Sam, hope you're well!!", 'Hey Sam, quick one...', 'Sam,']
const PILLS = ['Free', 'Private', 'Open source', 'Mac']

export function EmailByTalkingCard({
	mascotSrc,
	logoSrc,
	sans,
	mono,
}: {
	mascotSrc: string
	logoSrc: string
	sans?: string
	mono?: string
}) {
	// Listening pose = left third of the 1920x819 sheet, cropped (40,120)-(640,760).
	const s = 702 / 640
	return (
		<div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', backgroundColor: CREAM, fontFamily: sans }}>
			<div style={{ position: 'absolute', left: 912, top: 112, width: 658, height: 702, overflow: 'hidden', display: 'flex' }}>
				<img alt="" src={mascotSrc} width={Math.round(1920 * s)} height={Math.round(819 * s)} style={{ position: 'absolute', left: Math.round(-40 * s), top: Math.round(-120 * s) }} />
			</div>
			<div style={{ position: 'absolute', left: 50, top: 100, display: 'flex', flexDirection: 'column' }}>
				<div style={{ fontSize: 62, fontWeight: 800, color: FOREST, lineHeight: 1.12, letterSpacing: -1 }}>One-line reply.</div>
				<div style={{ fontSize: 62, fontWeight: 800, color: ACCENT, lineHeight: 1.12, letterSpacing: -1 }}>Fourth draft.</div>
				<div style={{ marginTop: 26, width: 905, display: 'flex', flexDirection: 'column', borderRadius: 16, backgroundColor: '#fffdf7', border: '2px solid #e8dcc2', boxShadow: '0 10px 28px rgba(18,59,45,0.16)', overflow: 'hidden' }}>
					<div style={{ height: 40, backgroundColor: FOREST, display: 'flex', alignItems: 'center', paddingLeft: 16 }}>
						<div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: CORAL, marginRight: 8 }} />
						<div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: '#e0b26a', marginRight: 8 }} />
						<div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: MINT, marginRight: 22 }} />
						<div style={{ fontFamily: mono, fontSize: 17, color: CREAM }}>reply_to_sam.txt</div>
					</div>
					<div style={{ display: 'flex', flexDirection: 'column', padding: '20px 22px 30px 22px' }}>
						{DRAFTS.map((t) => (
							<div key={t} style={{ fontFamily: mono, fontSize: 26, color: GREY, textDecoration: 'line-through', textDecorationColor: CORAL, marginBottom: 18 }}>{t}</div>
						))}
						<div style={{ fontFamily: mono, fontSize: 26, fontWeight: 700, color: INK }}>Thursday works. Thanks!</div>
					</div>
				</div>
				<div style={{ marginTop: 30, display: 'flex' }}>
					<div style={{ display: 'flex', alignItems: 'center', height: 54, borderRadius: 99, backgroundColor: FOREST, padding: '0 28px 0 18px' }}>
						<div style={{ width: 19, height: 19, borderRadius: 99, backgroundColor: MINT, marginRight: 14 }} />
						<div style={{ fontSize: 27, fontWeight: 700, color: CREAM }}>Or hold a key and say it.</div>
					</div>
				</div>
			</div>
			<div style={{ position: 'absolute', left: 50, right: 50, top: 828, height: 2, backgroundColor: '#e8dcc2' }} />
			<div style={{ position: 'absolute', left: 50, right: 50, top: 846, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					<img alt="" src={logoSrc} width={33} height={33} style={{ borderRadius: 99, marginRight: 10 }} />
					<div style={{ fontFamily: mono, fontSize: 23, fontWeight: 700, color: FOREST, marginRight: 20 }}>tucky.</div>
					{PILLS.map((p) => (
						<div key={p} style={{ display: 'flex', fontSize: 16, fontWeight: 700, color: FOREST, backgroundColor: '#e8f3eb', border: `1.5px solid ${ACCENT}`, borderRadius: 99, padding: '4px 12px', marginRight: 9 }}>{p}</div>
					))}
				</div>
				<div style={{ fontFamily: mono, fontSize: 19, color: AMBER }}>tucky.ai-juicing.com</div>
			</div>
		</div>
	)
}
