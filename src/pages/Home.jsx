import Hero from '../components/Hero.jsx'
import PromoBanner from '../components/PromoBanner.jsx'
import Categories from '../components/Categories.jsx'
import FeaturedProducts from '../components/FeaturedProducts.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Newsletter from '../components/Newsletter.jsx'

export default function Home() {
	return (
		<>
			<Hero />
			<PromoBanner />
			<Categories />
			<FeaturedProducts />
			<Testimonials />
			<Newsletter />
		</>
	)
}

