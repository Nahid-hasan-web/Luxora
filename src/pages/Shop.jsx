import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/sampleProducts.js'

function useQuery() {
	const { search } = useLocation()
	return useMemo(() => new URLSearchParams(search), [search])
}

export default function Shop() {
	const query = useQuery()
	const category = query.get('category')
	const filtered = category ? products.filter(p => p.category === category) : products

	return (
		<section className="container py-10">
			<div className="mb-6">
				<h1 className="text-2xl font-semibold tracking-tight">Shop</h1>
				{category && <p className="text-sm text-gray-600">Category: {category}</p>}
			</div>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{filtered.map(p => (
					<ProductCard key={p.id} product={p} />
				))}
			</div>
		</section>
	)
}

