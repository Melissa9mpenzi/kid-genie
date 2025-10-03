// Kid Genie JavaScript - Interactive Features

// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧞 Kid Genie is ready!');
    
    // Add click animation to all cards
    const cards = document.querySelectorAll('.section-card, .story-card, .game-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });

    // Add welcome message on homepage
    if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
        setTimeout(() => {
            console.log('Welcome to Kid Genie! 🎉');
        }, 1000);
    }
});

// Function to show coming soon alerts (can be customized later)
function showComingSoon(feature) {
    alert(`${feature} feature is coming soon! 🎉 Stay tuned for more exciting updates!`);
}

// Add smooth scrolling to all links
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