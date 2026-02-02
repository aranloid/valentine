// ========== BACKGROUND STARS ==========
function createStars() {
    const starsContainer = document.querySelector('.stars-container');
    const starCount = 100;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// ========== FLOATING PARTICLES ==========
function createParticles() {
    const particlesContainer = document.querySelector('.particles-container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerHTML = '✨';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${3 + Math.random() * 4}s infinite ease-in-out`;
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        particlesContainer.appendChild(particle);
    }
}

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);

// ========== NO BUTTON ESCAPE ==========
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

function moveNoButton() {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

// ========== YES BUTTON CLICK ==========
yesBtn.addEventListener('click', function() {
    triggerCelebration();
});

// ========== CELEBRATION FUNCTION ==========
function triggerCelebration() {
    // Show celebration screen
    const celebration = document.getElementById('celebration');
    celebration.classList.add('active');
    
    // Create confetti
    createConfetti();
    
    // Create falling roses
    createFallingRoses();
    
    // Create floating hearts
    createFloatingHearts();
    
    // Play some visual effects
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, #ff006e 0%, #ff4589 50%, #ff006e 100%)';
        document.body.style.transition = 'all 1s ease';
    }, 100);
}

// ========== CONFETTI CREATION ==========
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = -10 + 'px';
        confetti.style.background = ['#ff006e', '#ffb3d9', '#ff4589', '#ffd6e8'][Math.floor(Math.random() * 4)];
        confetti.style.delay = Math.random() * 0.3 + 's';
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// ========== FALLING ROSES ==========
function createFallingRoses() {
    const rosesFall = document.getElementById('rosesFall');
    const roseCount = 15;
    
    for (let i = 0; i < roseCount; i++) {
        const rose = document.createElement('div');
        rose.className = 'rose';
        rose.textContent = '🌹';
        rose.style.left = Math.random() * 100 + '%';
        rose.style.animationDelay = Math.random() * 0.5 + 's';
        rosesFall.appendChild(rose);
        
        setTimeout(() => rose.remove(), 3500);
    }
}

// ========== FLOATING HEARTS ==========
function createFloatingHearts() {
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '💕', '💖', '💝'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        floatingHeartsContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 4100);
    }
}

// ========== REGULAR FLOATING HEARTS (AMBIENT) ==========
function createAmbientHearts() {
    const container = document.querySelector('.floating-hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '💕', '💖'][Math.floor(Math.random() * 3)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = '1em';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 4100);
    }, 2000);
}

// ========== ROSE CURSOR TRAIL ==========
document.addEventListener('mousemove', (e) => {
    // Occasional rose sparkles on mouse move
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.zIndex = '999';
        sparkle.style.fontSize = '1.2em';
        sparkle.style.opacity = '0.8';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.style.transition = 'all 0.8s ease-out';
            sparkle.style.opacity = '0';
            sparkle.style.transform = 'translateY(-30px)';
        }, 10);
        
        setTimeout(() => sparkle.remove(), 800);
    }
});

// ========== INITIALIZE ==========
window.addEventListener('DOMContentLoaded', () => {
    createStars();
    createParticles();
    createAmbientHearts();
});

// ========== EASTER EGG: KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Press 'Y' for yes
    if (e.key.toLowerCase() === 'y') {
        yesBtn.click();
    }
    
    // Press 'L' to create extra love
    if (e.key.toLowerCase() === 'l') {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.textContent = '💕';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.bottom = '-50px';
                document.querySelector('.floating-hearts').appendChild(heart);
                setTimeout(() => heart.remove(), 4100);
            }, i * 100);
        }
    }
});

// ========== ANIMATIONS HELPER ==========
// Add some extra animations on page load
window.addEventListener('load', () => {
    // Add a subtle animation to the whole container
    const container = document.querySelector('.container');
    container.style.animation = 'none';
});
