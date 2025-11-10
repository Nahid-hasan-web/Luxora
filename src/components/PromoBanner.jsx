import { FiTruck, FiRefreshCw, FiShield } from 'react-icons/fi'

const perks = [
	{ icon: FiTruck, title: 'Free Shipping', desc: 'On orders over $50' },
	{ icon: FiRefreshCw, title: 'Easy Returns', desc: '30‑day hassle free' },
	{ icon: FiShield, title: 'Secure Checkout', desc: 'Trusted payments' }
]

export default function PromoBanner() {
	return (
		<section className="container py-10">
			<div className="grid gap-4 md:grid-cols-3">
				{perks.map((p, i) => (
					<div key={i} className="card flex items-center gap-4 p-5">
						<p.icon className="h-6 w-6 text-brand-700" />
						<div>
							<p className="font-medium">{p.title}</p>
							<p className="text-sm text-gray-600">{p.desc}</p>
						</div>
					</div>
				))}
			</div>
		</section>
	)
}

