/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx}'
	],
	theme: {
		extend: {
			colors: {
				brand: {
					50: '#eef9ff',
					100: '#dcf1ff',
					200: '#b5e4ff',
					300: '#7fd2ff',
					400: '#39b6ff',
					500: '#0e9cff',
					600: '#007ae6',
					700: '#005fb4',
					800: '#064f8a',
					900: '#0b426f',
					950: '#072a47'
				}
			},
			boxShadow: {
				card: '0 8px 30px rgba(0,0,0,0.06)'
			},
			container: {
				center: true,
				padding: {
					DEFAULT: '1rem',
					sm: '1.25rem',
					lg: '2rem',
					xl: '2.5rem',
					'2xl': '3rem'
				}
			}
		}
	},
	plugins: []
}

