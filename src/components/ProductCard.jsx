import { Link } from 'react-router-dom'
import { FiHeart } from 'react-icons/fi'
import { formatCurrency } from '../utils/formatCurrency.js'

export default function ProductCard({ product }) {
	return (
		<div className="card group overflow-hidden">
			<Link to={`/product/${product.id}`} className="block">
				<div className="relative">
					<img src={product.image} alt={product.title} className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
					<button className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 ring-1 ring-gray-200 backdrop-blur hover:bg-white">
						<FiHeart />
					</button>
				</div>
				<div className="space-y-1 p-4">
					<div className="flex items-center justify-between">
						<h3 className="font-medium">{product.title}</h3>
						<span className="badge">{product.tag}</span>
					</div>
					<p className="text-sm text-gray-600">{product.subtitle}</p>
					<div className="flex items-baseline gap-2">
						<span className="text-lg font-semibold">{formatCurrency(product.price)}</span>
						{product.compareAtPrice && (
							<span className="text-sm text-gray-400 line-through">{formatCurrency(product.compareAtPrice)}</span>
						)}
					</div>
				</div>
			</Link>
		</div>
	)
}

