import { useParams } from 'react-router-dom'
import { products } from '../data/sampleProducts.js'
import { formatCurrency } from '../utils/formatCurrency.js'

export default function Product() {
	const { id } = useParams()
	const product = products.find(p => String(p.id) === String(id))

	if (!product) {
		return (
			<section className="container py-10">
				<p>Product not found.</p>
			</section>
		)
	}

	return (
		<section className="container py-10">
			<div className="grid gap-8 md:grid-cols-2">
				<img src={product.image} alt={product.title} className="h-[460px] w-full rounded-xl object-cover" />
				<div className="space-y-5">
					<h1 className="text-2xl font-semibold">{product.title}</h1>
					<p className="text-gray-600">{product.description}</p>
					<div className="flex items-baseline gap-3">
						<span className="text-2xl font-bold">{formatCurrency(product.price)}</span>
						{product.compareAtPrice && (
							<span className="text-sm text-gray-400 line-through">{formatCurrency(product.compareAtPrice)}</span>
						)}
					</div>
					<div className="flex gap-3">
						<button className="btn-primary h-11 px-6">Add to cart</button>
						<button className="btn-outline h-11 px-6">Buy now</button>
					</div>
					<ul className="space-y-1 text-sm text-gray-600">
						<li>• Free shipping over $50</li>
						<li>• 30‑day returns</li>
						<li>• Secure checkout</li>
					</ul>
				</div>
			</div>
		</section>
	)
}

