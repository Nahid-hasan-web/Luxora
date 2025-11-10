import { Link } from 'react-router-dom'
import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi'

export default function Footer() {
	return (
		<footer className="mt-12 border-t border-gray-200 bg-white">
			<div className="container py-10">
				<div className="grid gap-8 md:grid-cols-4">
					<div className="space-y-3">
						<Link to="/" className="flex items-center gap-2 font-semibold">
							<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-white">e</span>
							<span className="text-lg">E‑Commerce</span>
						</Link>
						<p className="text-sm text-gray-600">Modern essentials for everyday life.</p>
						<div className="flex gap-3">
							<a className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50" href="#" aria-label="Twitter"><FiTwitter /></a>
							<a className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50" href="#" aria-label="Instagram"><FiInstagram /></a>
							<a className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50" href="#" aria-label="Facebook"><FiFacebook /></a>
						</div>
					</div>
					<div>
						<p className="mb-3 font-medium">Shop</p>
						<ul className="space-y-2 text-sm text-gray-600">
							<li><a href="/shop?category=men">Men</a></li>
							<li><a href="/shop?category=women">Women</a></li>
							<li><a href="/shop?category=accessories">Accessories</a></li>
							<li><a href="/shop?category=sale">Sale</a></li>
						</ul>
					</div>
					<div>
						<p className="mb-3 font-medium">Support</p>
						<ul className="space-y-2 text-sm text-gray-600">
							<li><a href="#">Contact</a></li>
							<li><a href="#">Shipping</a></li>
							<li><a href="#">Returns</a></li>
							<li><a href="#">FAQ</a></li>
						</ul>
					</div>
					<div>
						<p className="mb-3 font-medium">Company</p>
						<ul className="space-y-2 text-sm text-gray-600">
							<li><a href="#">About</a></li>
							<li><a href="#">Careers</a></li>
							<li><a href="#">Sustainability</a></li>
							<li><a href="#">Press</a></li>
						</ul>
					</div>
				</div>
				<div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-6 text-xs text-gray-500 sm:flex-row">
					<p>© {new Date().getFullYear()} E‑Commerce. All rights reserved.</p>
					<div className="flex gap-4">
						<Link to="#">Privacy</Link>
						<Link to="#">Terms</Link>
						<Link to="#">Cookies</Link>
					</div>
				</div>
			</div>
		</footer>
	)
}

