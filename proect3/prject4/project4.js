document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling for nav links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Login Form Interaction
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;

            // Premium notification style
            const originalBtn = e.target.querySelector('button');
            const originalText = originalBtn.innerText;

            originalBtn.innerText = 'Authenticating...';
            originalBtn.style.opacity = '0.7';

            setTimeout(() => {
                alert(`Welcome back, ${username}! Login successful.`);
                originalBtn.innerText = originalText;
                originalBtn.style.opacity = '1';
                loginForm.reset();
            }, 1000);
        });
    }

    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
