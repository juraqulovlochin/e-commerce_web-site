// static/js/scrollbar.js

// Progress bar funksiyalari
function initializeScrollEffects() {
    // Progress bar
    const progressBar = document.getElementById('progressBar');

    // Scroll progressi
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / documentHeight) * 100;

        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }

        // Back to top tugmasi
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (scrollTop > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });

    // Back to top funksiyasi
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Sectionga yumshoq scroll
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Parallax effektlari
    window.addEventListener('scroll', () => {
        const parallaxElements = document.querySelectorAll('.parallax-bg');
        parallaxElements.forEach(element => {
            const scrollPosition = window.pageYOffset;
            const elementPosition = element.offsetTop;
            const distance = scrollPosition - elementPosition;

            if (distance > -window.innerHeight && distance < element.offsetHeight) {
                const speed = 0.5;
                element.style.backgroundPositionY = distance * speed + 'px';
            }
        });
    });

    // Scroll animatsiyalari
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Animatsiya qilinadigan elementlar
    const animatedElements = document.querySelectorAll('.card-hover, .product-card, .news-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    console.log('Scroll effektlari yuklandi');
}

// DOM yuklanganda ishga tushirish
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeScrollEffects);
} else {
    initializeScrollEffects();
}