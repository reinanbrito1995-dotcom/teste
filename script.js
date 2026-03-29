/* =========================================
   1. Lógica do Preloader
========================================= */
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const progressBar = document.querySelector('.progress-bar');
    
    let progress = 0;
    
    // Cria uma animação suave simulando o carregamento dos recursos pesados
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10; 
        
        if (progress >= 100) {
            progress = 100;
            progressBar.style.width = progress + '%';
            clearInterval(interval);
            
            // Aguarda meio segundo após chegar em 100% e faz o fade out do loader
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
                
                // Remove a classe que travava o scroll da página
                document.body.classList.remove('loading');
            }, 500);
            
        } else {
            progressBar.style.width = progress + '%';
        }
    }, 150);
});


document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       2. Lógica do Carrossel (Auto-play com Fade)
    ========================================= */
    const slides = document.querySelectorAll('.carousel-slide');
    let currentSlide = 0;
    const intervalTime = 3000;

    const nextSlide = () => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    };

    if(slides.length > 0) {
        setInterval(nextSlide, intervalTime);
    }

    /* =========================================
       3. Animações de Scroll (Intersection Observer)
    ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-fade, .animate-slide-up');
    animatedElements.forEach(el => observer.observe(el));

});