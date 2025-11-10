import ProductCard from './ProductCard.jsx'
import { products } from '../data/sampleProducts.js'

export default function FeaturedProducts() {
	return (
		<section id="featured" className="container py-10">
			<div className="mb-6 flex items-end justify-between">
				<div>
					<h2 className="text-2xl font-semibold tracking-tight">Featured</h2>
					<p className="text-sm text-gray-600">Handpicked favorites this week</p>
				</div>
				<a href="/shop" className="text-sm font-medium text-brand-700 hover:text-brand-800">View All</a>
			</div>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{products.slice(0, 8).map(p => (
					<ProductCard key={p.id} product={p} />
				))}
			</div>
		</section>
	)
}

