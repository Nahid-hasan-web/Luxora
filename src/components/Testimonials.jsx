const testimonials = [
	{
		name: 'Ava Martinez',
		quote: 'Quality is excellent and shipping was fast. My new go‑to store!',
		avatar: 'https://i.pravatar.cc/100?img=5'
	},
	{
		name: 'Liam Johnson',
		quote: 'Great fits and colors. The basics collection is insanely comfortable.',
		avatar: 'https://i.pravatar.cc/100?img=12'
	},
	{
		name: 'Sophia Lee',
		quote: 'Minimal design, premium feel. Customer service was super helpful.',
		avatar: 'https://i.pravatar.cc/100?img=32'
	}
]

export default function Testimonials() {
	return (
		<section className="container py-10">
			<div className="mb-6">
				<h2 className="text-2xl font-semibold tracking-tight">What customers say</h2>
			</div>
			<div className="grid gap-6 md:grid-cols-3">
				{testimonials.map((t, i) => (
					<div key={i} className="card p-6">
						<div className="mb-4 flex items-center gap-3">
							<img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
							<p className="font-medium">{t.name}</p>
						</div>
						<p className="text-gray-700">“{t.quote}”</p>
					</div>
				))}
			</div>
		</section>
	)
}

