import { Link } from 'react-router-dom'

export default function NotFound() {
	return (
		<section className="container py-20">
			<div className="mx-auto max-w-md text-center">
				<h1 className="text-7xl font-bold tracking-tight">404</h1>
				<p className="mt-2 text-gray-600">Page not found</p>
				<Link to="/" className="btn-primary mt-6">Go Home</Link>
			</div>
		</section>
	)
}

