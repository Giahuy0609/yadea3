export default class FeatureEffects {
    constructor() {
        this.features = document.querySelectorAll('.feature');
        if (this.features.length === 0) return;

        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    const effectImg = entry.target.querySelector('.feature__img-effect');
                    if (effectImg) {
                        effectImg.style.opacity = '1';
                        effectImg.style.transform = effectImg.style.transform.replace('scale(1)', 'scale(1.1)');
                    }
                }
            });
        }, { threshold: 0.2 });

        this.features.forEach(feat => observer.observe(feat));
    }
}