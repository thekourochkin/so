// PrivatClaw Brutalism 2.0 - Minimal JavaScript

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Button click effect
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        this.style.transform = 'translate(0, 0)';
        this.style.boxShadow = 'none';
        
        setTimeout(() => {
            this.style.transform = '';
            this.style.boxShadow = '';
        }, 100);
    });
});

// Console message
console.log('%cPRIVATCLAW', 'font-size: 24px; font-weight: bold; color: #0000FF;');
console.log('%cYOUR PRIVATE AI ASSISTANT', 'font-size: 14px; color: #000;');
console.log('%cNO BS. JUST CODE.', 'font-size: 12px; color: #808080;');
