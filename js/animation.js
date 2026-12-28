(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cardSelector = '.timeline-item, .project-card, .contact-card';
    const revealTargets = document.querySelectorAll(
        `section:not(.hero), .section-title, ${cardSelector}`
    );

    if (revealTargets.length) {
        revealTargets.forEach((el) => {
            el.classList.add('reveal');

            if (el.matches(cardSelector) && el.parentElement) {
                const siblings = Array.from(el.parentElement.children).filter((child) =>
                    child.matches(cardSelector)
                );
                const index = siblings.indexOf(el);
                el.style.setProperty('--reveal-delay', `${Math.min(index * 85, 340)}ms`);
            }
        });

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealTargets.forEach((el) => el.classList.add('is-visible'));
        } else {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    });
                },
                {
                    threshold: 0.08,
                    rootMargin: '0px 0px -30px 0px',
                }
            );

            revealTargets.forEach((el) => observer.observe(el));
        }
    }

    // Tilt sutil en tarjetas solo para punteros precisos (mouse)
    const canTilt =
        !prefersReducedMotion &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!canTilt) return;

    const tiltCards = document.querySelectorAll('.project-card, .contact-card');
    const maxTilt = 5; // grados

    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const rotateX = (-y * maxTilt).toFixed(2);
            const rotateY = (x * maxTilt).toFixed(2);

            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();