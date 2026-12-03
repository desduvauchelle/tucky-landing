'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'

export interface NavDropdownGroup {
	label: string
	href: string
	items: { href: string; label: string }[]
}

const RING = 'focus-visible:[outline:2px_solid_var(--color-primary)]! focus-visible:outline-offset-2!'

export function NavDropdown({ group }: { group: NavDropdownGroup }) {
	const [dismissed, setDismissed] = useState(false)
	const triggerRef = useRef<HTMLAnchorElement>(null)
	const contentRef = useRef<HTMLDivElement>(null)

	return (
		<div
			className="dropdown dropdown-hover"
			onMouseEnter={() => setDismissed(false)}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) setDismissed(false)
			}}
			onKeyDown={(e) => {
				if (e.key === 'Escape' && !dismissed) {
					// Close the menu but keep focus on the trigger so Tab / ArrowDown can reopen it.
					setDismissed(true)
					triggerRef.current?.focus()
				} else if (e.key === 'ArrowDown' && e.target === triggerRef.current) {
					e.preventDefault()
					flushSync(() => setDismissed(false))
					contentRef.current?.querySelector('a')?.focus()
				}
			}}
		>
			<Link
				ref={triggerRef}
				href={group.href}
				className={`flex items-center gap-1 text-base-content/70 transition-colors hover:text-primary ${RING}`}
			>
				{group.label}
				<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<polyline points="6 9 12 15 18 9" />
				</svg>
			</Link>
			<div ref={contentRef} className={`dropdown-content z-50 pt-2${dismissed ? ' !hidden' : ''}`}>
				<ul className="menu w-60 rounded-box border border-base-content/10 bg-base-100 p-2 shadow-lg">
					{group.items.map((item) => (
						<li key={item.href}>
							<Link href={item.href} className="focus-visible:[outline:2px_solid_var(--color-primary)]! focus-visible:-outline-offset-2!">
								{item.label}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}
