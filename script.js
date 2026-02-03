//for grids used in menu
const hasSupported = CSS.supports('selector(:has(.item))')

const grid = document.querySelector('.grid')
const items = document.querySelectorAll('.item')

const initializeAnimation = () => {
	items.forEach((item, index) => {
		gsap.set(item, {
			'--innerTrack': '0fr'
		})
		
		item.addEventListener('mouseenter', (e) => {
			gsap.to(grid, {
				'--r1': index === 0 || index === 1 ? '2fr' : '1fr',
				'--r2': index === 2 || index === 3 ? '2fr' : '1fr',
				'--c1': index === 0 || index === 2 ? '2fr' : '1fr',
				'--c2': index === 1 || index === 3 ? '2fr' : '1fr',
				duration: 0.2,
				ease: 'power1.inOut'
			})
			gsap.to(e.target, {
				'--innerTrack': '1fr',
				duration: 0.3,
			})
		})

		item.addEventListener('mouseleave', (e) => {
			gsap.to(grid, {
				'--r1': '1fr',
				'--r2': '1fr',
				'--c1': '1fr',
				'--c2': '1fr',
				duration: 0.2,
				ease: 'power1.inOut'
			})
			gsap.to(e.target, {
				'--innerTrack': '0fr',
				duration: 0.3,
			})
		})
	})
}

const checkSupport = () => {
	if (hasSupported) {
		console.log('supported!')
	} else {
		console.log('not supported')
		initializeAnimation()
	}
}

checkSupport()