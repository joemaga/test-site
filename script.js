document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Kinetic Typography & Scroll Observers (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 2. Magnetic Hover Effect (Calculate cursor position within card)
    const cards = document.querySelectorAll('.magnetic-wrap');
    
    cards.forEach(card => {
        const glow = card.querySelector('.magnetic-glow');
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            if (glow) {
                glow.style.left = `${x}px`;
                glow.style.top = `${y}px`;
            }
        });
    });

    // 3. Initiate first load animation immediately
    setTimeout(() => {
        const firstReveal = document.querySelector('header.reveal');
        if (firstReveal) firstReveal.classList.add('active');
    }, 100);

    // 4. Active Nav Link — highlight current page
    let currentFile = window.location.pathname.split('/').pop();
    if (!currentFile || currentFile === '') {
        currentFile = 'index.html';
    }
    
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        if (link.getAttribute('data-page') === currentFile) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
});
