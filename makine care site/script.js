document.addEventListener('DOMContentLoaded', () => {
    // Animation au défilement (Scroll Reveal)
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .hero-content, h2').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
});
// Si l'utilisateur a activé le mode sombre sur son téléphone, le site s'adapte
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode-lite'); // Tu peux définir des styles légers dans le CSS
}