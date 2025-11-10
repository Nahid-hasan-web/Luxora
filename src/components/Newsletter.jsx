export default function Newsletter() {
	return (
		<section className="container py-12">
			<div className="card grid gap-6 p-8 md:grid-cols-2 md:items-center">
				<div>
					<h3 className="text-xl font-semibold">Get 10% off your first order</h3>
					<p className="text-sm text-gray-600">Join our newsletter for exclusive deals and new drops.</p>
				</div>
				<form className="flex flex-col gap-3 sm:flex-row">
					<input
						type="email"
						placeholder="Enter your email"
						className="h-11 w-full rounded-md border border-gray-300 px-3 outline-none ring-0 focus:border-brand-500"
					/>
					<button type="submit" className="btn-primary h-11">Subscribe</button>
				</form>
			</div>
		</section>
	)
}

