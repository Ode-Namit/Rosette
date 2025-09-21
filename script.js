document.addEventListener('DOMContentLoaded', function() {
    // --- Gate Animation Logic ---
    const gateContainer = document.getElementById('gate-container');
    const leftGate = document.getElementById('left-gate');
    const rightGate = document.getElementById('right-gate');
    const content = document.getElementById('content');
    let gatesHaveOpened = false;

    const openGates = () => {
        if (gatesHaveOpened) return;
        gatesHaveOpened = true;

        leftGate.classList.add('open');
        rightGate.classList.add('open');
        gateContainer.classList.add('opened');

        setTimeout(() => {
            content.style.visibility = 'visible';
            content.style.opacity = '1';
        }, 500);

        setTimeout(() => {
            gateContainer.style.display = 'none';
        }, 2500);
    };

    gateContainer.addEventListener('click', openGates);
    gateContainer.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            openGates();
        }
    });

    // --- NEW: Scroll Animation Logic ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    // Observe all sections for animation
    const sectionsToAnimate = document.querySelectorAll('.poem-section, .ode-container, .message-section, .personal-section');
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });
});

