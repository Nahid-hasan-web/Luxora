import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiShoppingBag, FiSearch, FiMenu, FiX } from 'react-icons/fi'

const navItems = [
	{ to: '/', label: 'Home' },
	{ to: '/shop', label: 'Shop' },
	{ to: '/cart', label: 'Cart' }
]

export default function Navbar() {
	const [open, setOpen] = useState(false)

	return (
		<header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
			<div className="container flex h-16 items-center justify-between">
				<div className="flex items-center gap-3">
					<button aria-label="Open Menu" className="md:hidden" onClick={() => setOpen(true)}>
						<FiMenu className="h-6 w-6" />
					</button>
					<Link to="/" className="flex items-center gap-2 font-semibold">
						<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-white">e</span>
						<span className="text-lg">E‑Commerce</span>
					</Link>
				</div>

				<nav className="hidden md:flex md:items-center md:gap-6">
					{navItems.map(item => (
						<NavLink
							key={item.to}
							to={item.to}
							className={({ isActive }) =>
								`text-sm transition-colors hover:text-gray-900 ${isActive ? 'text-gray-900' : 'text-gray-600'}`
							}
						>
							{item.label}
						</NavLink>
					))}
				</nav>

				<div className="flex items-center gap-3">
					<button className="hidden h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50 md:inline-flex">
						<FiSearch />
					</button>
					<Link to="/cart" className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gray-900 text-white hover:bg-gray-800">
						<FiShoppingBag />
					</Link>
				</div>
			</div>

			{/* Mobile drawer */}
			<div className={`fixed inset-0 z-50 bg-black/40 transition-opacity md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setOpen(false)} />
			<aside className={`fixed left-0 top-0 z-50 h-full w-72 transform bg-white p-4 shadow-lg transition-transform md:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}>
				<div className="mb-6 flex items-center justify-between">
					<Link to="/" className="flex items-center gap-2 font-semibold" onClick={() => setOpen(false)}>
						<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-white">e</span>
						<span className="text-lg">E‑Commerce</span>
					</Link>
					<button className="rounded-md border border-gray-200 p-2" onClick={() => setOpen(false)} aria-label="Close Menu">
						<FiX />
					</button>
				</div>
				<nav className="grid gap-2">
					{navItems.map(item => (
						<NavLink
							key={item.to}
							to={item.to}
							onClick={() => setOpen(false)}
							className={({ isActive }) =>
								`rounded-md px-3 py-2 text-sm transition-colors hover:bg-gray-50 ${isActive ? 'bg-gray-50 text-gray-900' : 'text-gray-700'}`
							}
						>
							{item.label}
						</NavLink>
					))}
				</nav>
			</aside>
		</header>
	)
}

