const categories = [
	{ id: 'men', name: 'Men', image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=1200&auto=format&fit=crop' },
	{ id: 'women', name: 'Women', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop' },
	{ id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1518112166137-85f9979a43a3?q=80&w=1200&auto=format&fit=crop' },
	{ id: 'sale', name: 'Sale', image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop' }
]

export default function Categories() {
	return (
		<section className="container py-10">
			<div className="mb-6 flex items-end justify-between">
				<div>
					<h2 className="text-2xl font-semibold tracking-tight">Shop by Category</h2>
					<p className="text-sm text-gray-600">Find what fits your style</p>
				</div>
			</div>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{categories.map(cat => (
					<a key={cat.id} href={`/shop?category=${cat.id}`} className="group relative overflow-hidden rounded-xl ring-1 ring-gray-100">
						<img src={cat.image} alt={cat.name} className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
						<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
						<div className="absolute bottom-3 left-3 rounded-md bg-white/90 px-3 py-1 text-sm font-medium">
							{cat.name}
						</div>
					</a>
				))}
			</div>
		</section>
	)
}

