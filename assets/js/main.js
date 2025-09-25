(function () {
	const navToggle = document.querySelector('.nav-toggle');
	const navList = document.querySelector('#primary-menu');
	const links = document.querySelectorAll('#primary-menu a');
	const themeToggle = document.getElementById('themeToggle');
	const root = document.documentElement;

	// Mobile nav toggle
	if (navToggle && navList) {
		navToggle.addEventListener('click', () => {
			const expanded = navToggle.getAttribute('aria-expanded') === 'true';
			navToggle.setAttribute('aria-expanded', String(!expanded));
			navList.classList.toggle('open');
		});
	}

	// Close mobile nav on link click
	links.forEach((a) => a.addEventListener('click', () => {
		navList.classList.remove('open');
		navToggle.setAttribute('aria-expanded', 'false');
	}));

	// Smooth scroll is handled by CSS; ensure keyboard focus moves
	links.forEach((a) => a.addEventListener('click', (e) => {
		const href = a.getAttribute('href');
		if (href && href.startsWith('#')) {
			const target = document.querySelector(href);
			if (target) target.setAttribute('tabindex', '-1');
		}
	}));

	// Section reveal on scroll
	const revealEls = document.querySelectorAll('.reveal');
	const io = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				io.unobserve(entry.target);
			}
		}
	}, { threshold: 0.16 });

	revealEls.forEach((el) => io.observe(el));

	// Active link highlighting on scroll
	const sections = document.querySelectorAll('main section[id]');
	const linkById = new Map(Array.from(links).map((a) => [a.getAttribute('href'), a]));

	const onScroll = () => {
		let activeId = null;
		const scrollY = window.scrollY + 100; // offset for header
		sections.forEach((sec) => {
			const rect = sec.getBoundingClientRect();
			const top = rect.top + window.scrollY;
			if (scrollY >= top && scrollY < top + sec.offsetHeight) activeId = `#${sec.id}`;
		});
		links.forEach((a) => a.classList.remove('active'));
		if (activeId && linkById.get(activeId)) linkById.get(activeId).classList.add('active');
	};
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	// Footer year
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = String(new Date().getFullYear());

	// Theme handling with persistence and system preference
	const applyTheme = (theme) => {
		if (theme === 'light') {
			root.setAttribute('data-theme', 'light');
			if (themeToggle) themeToggle.textContent = '☀️';
		} else {
			root.removeAttribute('data-theme');
			if (themeToggle) themeToggle.textContent = '🌙';
		}
	};

	const storedTheme = localStorage.getItem('theme');
	if (storedTheme) {
		applyTheme(storedTheme);
	} else {
		const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
		applyTheme(prefersLight ? 'light' : 'dark');
	}

	if (themeToggle) {
		themeToggle.addEventListener('click', () => {
			const isLight = root.getAttribute('data-theme') === 'light';
			const next = isLight ? 'dark' : 'light';
			applyTheme(next);
			localStorage.setItem('theme', next);
		});
	}
})();


