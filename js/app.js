// Big Money Scout - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize tooltips and popovers if any are added later via Bootstrap
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar-custom');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(30, 41, 59, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(30, 41, 59, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Add staggered animation delays to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay
                entry.target.style.animationDelay = `${index * 0.15}s`;
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    featureCards.forEach(card => {
        // Initially set opacity to 0 via CSS if we want to observe, 
        // but since we are using classes, let's just make sure they start ready
        card.style.opacity = '0'; 
        observer.observe(card);
    });
});
