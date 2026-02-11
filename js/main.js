// Cybersigil Designs - JavaScript for Interactivity and Stripe Integration

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the site
    initializeSite();
    
    // Add Y2K/Everskies effects
    addY2KEffects();
});

function initializeSite() {
    // Add event listeners to buy buttons
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', handlePurchase);
    });

    // Add event listener to large buy button on product detail page
    const buyButtonLarge = document.querySelector('#buy-now-btn');
    if (buyButtonLarge) {
        buyButtonLarge.addEventListener('click', handlePurchase);
    }

    // Add scroll animation for sigils
    animateSigilsOnScroll();

    // Add fog effect enhancement on mouse move
    enhanceFogEffect();
}

function addY2KEffects() {
    // Add cursor trail effect
    createCursorTrail();
    
    // Add random glitch effects
    setInterval(addRandomGlitch, 5000);
    
    // Add floating elements effect
    createFloatingElements();
    
    // Add animated background particles
    createBackgroundParticles();
    
    // Add text glitch effect to headings
    addTextGlitchEffects();
}

function createCursorTrail() {
    let cursor = { x: 0, y: 0 };
    let particles = [];
    const particleCount = 10;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        cursor.x = e.clientX;
        cursor.y = e.clientY;
    });

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.backgroundColor = '#ff0000';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.opacity = '0';
        document.body.appendChild(particle);
        particles.push({
            element: particle,
            size: Math.random() * 3 + 2,
            opacity: 0,
            x: 0,
            y: 0,
            delay: i * 0.05
        });
    }

    // Animate particles
    function animate() {
        particles.forEach((particle, index) => {
            const targetX = cursor.x;
            const targetY = cursor.y;
            
            // Apply delay
            if (Date.now() * 0.001 % 1 > particle.delay) {
                particle.x += (targetX - particle.x) * 0.3;
                particle.y += (targetY - particle.y) * 0.3;
                
                particle.opacity = 1 - (index / particleCount);
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
                particle.element.style.opacity = particle.opacity;
                particle.element.style.width = particle.size * particle.opacity + 'px';
                particle.element.style.height = particle.size * particle.opacity + 'px';
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function addRandomGlitch() {
    const glitchElements = document.querySelectorAll('.hero, .product-card, .sigil-border, .site-title');
    if (glitchElements.length > 0) {
        const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];
        
        // Add temporary glitch class
        randomElement.classList.add('glitch-effect');
        
        // Remove after a short time
        setTimeout(() => {
            randomElement.classList.remove('glitch-effect');
        }, 300);
    }
}

function createFloatingElements() {
    // Create floating cyber sigils
    for (let i = 0; i < 5; i++) {
        const floatEl = document.createElement('div');
        floatEl.innerHTML = `
            <svg class="floating-sigil" viewBox="0 0 100 100" style="
                position: fixed;
                width: 30px;
                height: 30px;
                opacity: 0.3;
                z-index: -1;
                pointer-events: none;
            ">
                <path d="M20,50 Q50,20 80,50 T50,80 Q20,50 50,20" stroke="#ff0000" fill="none" stroke-width="1"/>
                <circle cx="50" cy="50" r="8" stroke="#ff0000" fill="none" stroke-width="1"/>
            </svg>
        `;
        
        // Random position
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        
        floatEl.style.left = posX + 'px';
        floatEl.style.top = posY + 'px';
        
        document.body.appendChild(floatEl);
        
        // Animate floating
        let speedX = (Math.random() - 0.5) * 0.5;
        let speedY = (Math.random() - 0.5) * 0.5;
        
        function floatAnimate() {
            let currentX = parseFloat(floatEl.style.left);
            let currentY = parseFloat(floatEl.style.top);
            
            currentX += speedX;
            currentY += speedY;
            
            // Bounce off edges
            if (currentX <= 0 || currentX >= window.innerWidth - 30) speedX *= -1;
            if (currentY <= 0 || currentY >= window.innerHeight - 30) speedY *= -1;
            
            floatEl.style.left = currentX + 'px';
            floatEl.style.top = currentY + 'px';
            
            requestAnimationFrame(floatAnimate);
        }
        
        floatAnimate();
    }
}

function createBackgroundParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '-1';
    particleContainer.style.overflow = 'hidden';
    
    document.body.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = `rgba(${Math.random() > 0.5 ? 255 : 128}, ${Math.random() > 0.5 ? 0 : 255}, ${Math.random() > 0.5 ? 0 : 128}, ${Math.random() * 0.5 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        particleContainer.appendChild(particle);
        
        // Animate particle
        animateParticle(particle);
    }
    
    function animateParticle(particle) {
        let posX = parseFloat(particle.style.left);
        let posY = parseFloat(particle.style.top);
        let velX = (Math.random() - 0.5) * 0.2;
        let velY = (Math.random() - 0.5) * 0.2;
        
        function update() {
            posX += velX;
            posY += velY;
            
            if (posX > 100 || posX < 0) velX *= -1;
            if (posY > 100 || posY < 0) velY *= -1;
            
            particle.style.left = posX + '%';
            particle.style.top = posY + '%';
            
            requestAnimationFrame(update);
        }
        
        update();
    }
}

function addTextGlitchEffects() {
    // Add glitch effect to headings periodically
    const headings = document.querySelectorAll('h1, h2, h3, h4');
    
    headings.forEach(heading => {
        heading.addEventListener('mouseover', () => {
            applyGlitchEffect(heading);
        });
    });
    
    // Also apply randomly to any heading occasionally
    setInterval(() => {
        const randomHeading = headings[Math.floor(Math.random() * headings.length)];
        applyGlitchEffect(randomHeading);
    }, 10000);
}

function applyGlitchEffect(element) {
    const originalText = element.textContent;
    const originalTransform = element.style.transform;
    const originalTextShadow = element.style.textShadow;
    
    // Apply glitch effect
    element.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
    element.style.textShadow = `-${Math.random() * 3}px 0 ${Math.random() * 5}px #ff0000, ${Math.random() * 3}px 0 ${Math.random() * 5}px #00ffff`;
    
    // Temporarily change text
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?~`';
    let glitchedText = '';
    for (let i = 0; i < originalText.length; i++) {
        if (Math.random() > 0.7) {
            glitchedText += chars.charAt(Math.floor(Math.random() * chars.length));
        } else {
            glitchedText += originalText[i];
        }
    }
    element.textContent = glitchedText;
    
    // Revert after delay
    setTimeout(() => {
        element.textContent = originalText;
        element.style.transform = originalTransform;
        element.style.textShadow = originalTextShadow;
    }, 200);
}

function handlePurchase(event) {
    const button = event.target;
    const productId = button.getAttribute('data-product-id');
    
    // Show loading state
    button.textContent = 'PROCESSING...';
    button.disabled = true;

    // Create checkout session via serverless function
    fetch('/functions/create-checkout-session', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            productId: productId,
            successUrl: window.location.origin + '/thank-you.html',
            cancelUrl: window.location.href
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.sessionId) {
            // Redirect to Stripe Checkout
            return fetch('/functions/stripe-redirect', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    sessionId: data.sessionId
                })
            });
        } else {
            throw new Error(data.error || 'Failed to create checkout session');
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.url) {
            window.location.href = data.url;
        } else {
            throw new Error('No redirect URL received');
        }
    })
    .catch(error => {
        console.error('Error processing purchase:', error);
        alert('An error occurred during purchase. Please try again.');
        
        // Reset button state
        button.textContent = 'BUY NOW';
        button.disabled = false;
    });
}

function animateSigilsOnScroll() {
    // Add animation to sigils when they come into view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sigilObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }
        });
    }, observerOptions);

    // Observe all cyber sigils
    document.querySelectorAll('.cyber-sigil').forEach(sigil => {
        sigil.style.opacity = '0';
        sigil.style.transform = 'scale(0.8)';
        sigil.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        sigilObserver.observe(sigil);
    });
}

function enhanceFogEffect() {
    // Add subtle fog movement based on mouse position
    document.body.addEventListener('mousemove', (e) => {
        const fogOverlay = document.querySelector('.fog-overlay');
        if (!fogOverlay) return;

        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        // Apply subtle parallax effect to fog
        fogOverlay.style.backgroundPosition = `${x * 20 - 10}px ${y * 20 - 10}px`;
    });
}

// Utility function to show notification
function showNotification(message, isError = false) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '10px 20px',
        backgroundColor: isError ? '#cc0000' : '#00cc00',
        color: 'white',
        borderRadius: '4px',
        zIndex: '1000',
        fontFamily: "'VT323', monospace",
        fontSize: '1rem',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
    });
    
    document.body.appendChild(notification);
    
    // Remove notification after delay
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Function to validate form inputs
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#cc0000';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Function to handle form submission
function handleFormSubmission(formSelector, submitHandler) {
    const form = document.querySelector(formSelector);
    if (!form) return;
    
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        
        if (validateForm(form)) {
            submitHandler(new FormData(form));
        } else {
            showNotification('Please fill in all required fields.', true);
        }
    });
}

// Export functions for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeSite,
        handlePurchase,
        animateSigilsOnScroll,
        enhanceFogEffect,
        showNotification,
        validateForm,
        handleFormSubmission
    };
}