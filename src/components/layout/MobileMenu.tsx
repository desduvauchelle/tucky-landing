'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

interface NavLink {
	href: string
	label: string
}

interface MobileGroup {
	label: string
	href: string
	items: NavLink[]
}

export function MobileMenu({
	links,
	groups = [],
	locale,
}: {
	links: NavLink[]
	groups?: MobileGroup[]
	locale: string
}) {
	const [menuOpen, setMenuOpen] = useState(false)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const menuRef = useRef<HTMLDivElement>(null)
	const focusFirstOnOpen = useRef(false)

	// Opened from the keyboard: move focus to the first link.
	useEffect(() => {
		if (menuOpen && focusFirstOnOpen.current) {
			menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()
		}
		focusFirstOnOpen.current = false
	}, [menuOpen])

	// Escape closes the menu and returns focus to the menu button.
	useEffect(() => {
		if (!menuOpen) return
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== 'Escape') return
			setMenuOpen(false)
			buttonRef.current?.focus()
		}
		document.addEventListener('keydown', onKeyDown)
		return () => document.removeEventListener('keydown', onKeyDown)
	}, [menuOpen])

	return (
		<>
			<button
				className="lg:hidden btn btn-ghost btn-square"
				ref={buttonRef}
				onClick={(e) => {
					// detail === 0 means activated by keyboard (Enter / Space), not a pointer.
					focusFirstOnOpen.current = !menuOpen && e.detail === 0
					setMenuOpen(!menuOpen)
				}}
				aria-label="Toggle menu"
				aria-expanded={menuOpen}
				aria-controls="mobile-nav-menu"
			>
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-6 h-6 stroke-current">
					{menuOpen ? (
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
					) : (
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
					)}
				</svg>
			</button>

			{menuOpen && (
				<div
					id="mobile-nav-menu"
					ref={menuRef}
					onKeyDown={(e) => {
						// Tabbing past the last control closes the menu so focus never sits behind it.
						if (e.key !== 'Tab' || e.shiftKey) return
						const items = menuRef.current?.querySelectorAll<HTMLElement>('a, button')
						if (items?.length && e.target === items[items.length - 1]) setMenuOpen(false)
					}}
					className="lg:hidden border-t border-base-200 bg-base-100 absolute top-full left-0 right-0 shadow-lg">
					<nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
						{links.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className="text-base-content/70 hover:text-primary transition-colors py-1"
								onClick={() => setMenuOpen(false)}
							>
								{link.label}
							</Link>
						))}
						{groups.map((group) => (
							<div key={group.href} className="border-t border-base-200 pt-2">
								<Link
									href={group.href}
									className="block py-1 text-sm font-semibold text-base-content"
									onClick={() => setMenuOpen(false)}
								>
									{group.label}
								</Link>
								<div className="flex flex-col gap-1 pl-3">
									{group.items.map((item) => (
										<Link
											key={item.href}
											href={item.href}
											className="text-base-content/70 hover:text-primary transition-colors py-1 text-sm"
											onClick={() => setMenuOpen(false)}
										>
											{item.label}
										</Link>
									))}
								</div>
							</div>
						))}
						<LanguageSwitcher locale={locale} />
						<ThemeToggle />
					</nav>
				</div>
			)}
		</>
	)
}
