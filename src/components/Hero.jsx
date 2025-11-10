import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function Hero() {
	return (
		<section className="relative">
			<div className="container grid gap-10 py-12 md:grid-cols-2 md:items-center md:py-16">
				<div className="space-y-6">
					<span className="badge">New Season • 2025</span>
					<h1 className="text-4xl font-bold tracking-tight md:text-5xl">
						Discover Essential Styles Crafted for Everyday Comfort
					</h1>
					<p className="max-w-prose text-gray-600">
						Shop our curated collection of premium basics and statement pieces. Sustainable materials, modern fits, timeless colors.
					</p>
					<div className="flex flex-wrap gap-3">
						<Link to="/shop" className="btn-primary">
							Shop Now <FiArrowRight className="ml-2" />
						</Link>
						<a href="#featured" className="btn-outline">
							Browse Featured
						</a>
					</div>
				</div>
				<div className="relative">
					<div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-white to-brand-200 ring-1 ring-gray-100">
						<div className="absolute inset-6 rounded-2xl bg-[url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
					</div>
				</div>
			</div>
		</section>
	)
}

