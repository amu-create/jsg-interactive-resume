// ==========================================
// ADVANCED INTERACTIONS & EFFECTS
// ==========================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeInteractions);
} else {
    initializeInteractions();
}

function initializeInteractions() {
    // Magnetic Field Effect for Skills
    const hexagons = document.querySelectorAll('.hexagon');
    if (hexagons.length > 0) {
        hexagons.forEach(hex => {
            hex.addEventListener('mousemove', (e) => {
                const rect = hex.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                hex.style.transform = `
                    perspective(1000px)
                    rotateY(${x / 10}deg)
                    rotateX(${-y / 10}deg)
                    scale(1.1)
                `;
            });
            
            hex.addEventListener('mouseleave', () => {
                hex.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
            });
            
            // Click effect
            hex.addEventListener('click', () => {
                const skillName = hex.getAttribute('data-skill');
                if (skillName) {
                    createSkillExplosion(hex, skillName);
                }
            });
        });
    }
}

// Skill Explosion Effect
function createSkillExplosion(element, skillName) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #00ffff, #ff00ff);
            border-radius: 50%;
            left: ${centerX}px;
            top: ${centerY}px;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 / 20) * i;
        const velocity = 5 + Math.random() * 5;
        const lifetime = 1000 + Math.random() * 500;
        
        // Animate particle
        particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity * 50}px, ${Math.sin(angle) * velocity * 50}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: lifetime,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => particle.remove();
    }
    
    // Show skill detail popup
    showSkillDetail(skillName);
}

// Skill Detail Popup
function showSkillDetail(skillName) {
    const popup = document.createElement('div');
    popup.className = 'skill-popup';
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: linear-gradient(135deg, rgba(0, 255, 255, 0.95), rgba(255, 0, 255, 0.95));
        padding: 30px;
        border-radius: 20px;
        z-index: 10000;
        color: #000;
        font-weight: bold;
        font-size: 1.2rem;
        box-shadow: 0 0 50px rgba(0, 255, 255, 0.8);
        animation: popupAppear 0.3s forwards;
    `;
    
    popup.innerHTML = `
        <h3 style="margin-bottom: 10px; color: #000;">${skillName}</h3>
        <p style="color: #000;">Mastery Level: Expert</p>
        <button onclick="this.parentElement.remove()" style="
            margin-top: 15px;
            padding: 10px 20px;
            background: #000;
            color: #0ff;
            border: none;
            border-radius: 10px;
            cursor: pointer;
        ">Close</button>
    `;
    
    document.body.appendChild(popup);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popupAppear {
            to {
                transform: translate(-50%, -50%) scale(1);
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        popup.style.animation = 'popupDisappear 0.3s forwards';
        setTimeout(() => popup.remove(), 300);
    }, 3000);
}

// Timeline Item Hover Effect
document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const year = item.getAttribute('data-year');
        createTimeRipple(item, year);
    });
});

// Time Ripple Effect
function createTimeRipple(element, year) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        top: 30px;
        ${element.classList.contains('left') ? 'right: -10px' : 'left: -10px'};
        width: 20px;
        height: 20px;
        border: 2px solid #00ffff;
        border-radius: 50%;
        pointer-events: none;
        animation: timeRipple 1s ease-out;
    `;
    
    element.appendChild(ripple);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes timeRipple {
            to {
                width: 100px;
                height: 100px;
                margin-left: -40px;
                margin-top: -40px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => ripple.remove(), 1000);
}

// Showcase Card 3D Tilt Effect
document.querySelectorAll('.vortex-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        const tiltX = (y - 0.5) * 20;
        const tiltY = (x - 0.5) * -20;
        
        card.style.transform = `
            perspective(1000px)
            rotateX(${tiltX}deg)
            rotateY(${tiltY}deg)
            translateZ(20px)
        `;
        
        // Add lighting effect
        card.style.background = `
            linear-gradient(
                ${135 + tiltY * 2}deg,
                rgba(0, 255, 255, 0.1),
                rgba(255, 0, 255, 0.1)
            )
        `;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        card.style.background = '';
    });
});

// Smooth Scroll with Progress Indicator
let scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #00ffff, #ff00ff, #ffff00);
    z-index: 10000;
    transition: width 0.3s;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    scrollProgress.style.width = progress + '%';
});

// Interactive Contact Form Effects
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        createElectricArc(item);
    });
});

// Electric Arc Effect
function createElectricArc(element) {
    const arc = document.createElement('div');
    arc.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
    `;
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'width: 100%; height: 100%; position: absolute;';
    
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const rect = element.getBoundingClientRect();
    
    // Create lightning path
    let d = `M 0 ${rect.height / 2}`;
    for (let i = 0; i < 5; i++) {
        const x = (rect.width / 5) * (i + 1);
        const y = rect.height / 2 + (Math.random() - 0.5) * 20;
        d += ` L ${x} ${y}`;
    }
    
    path.setAttribute('d', d);
    path.setAttribute('stroke', '#00ffff');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('fill', 'none');
    path.setAttribute('filter', 'url(#glow)');
    
    // Add glow filter
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    filter.setAttribute('id', 'glow');
    
    const feGaussianBlur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
    feGaussianBlur.setAttribute('stdDeviation', '4');
    feGaussianBlur.setAttribute('result', 'coloredBlur');
    
    filter.appendChild(feGaussianBlur);
    defs.appendChild(filter);
    svg.appendChild(defs);
    svg.appendChild(path);
    arc.appendChild(svg);
    
    element.style.position = 'relative';
    element.appendChild(arc);
    
    // Animate and remove
    path.style.strokeDasharray = rect.width;
    path.style.strokeDashoffset = rect.width;
    path.style.animation = 'electricFlow 0.5s ease-out forwards';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes electricFlow {
            to {
                stroke-dashoffset: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => arc.remove(), 500);
}

// Orbital System Interactive
const orbitalSystem = document.querySelector('.orbital-system');
if (orbitalSystem) {
    let mouseX = 0;
    let mouseY = 0;
    
    orbitalSystem.addEventListener('mousemove', (e) => {
        const rect = orbitalSystem.getBoundingClientRect();
        mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
        mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
        
        document.querySelectorAll('.orbit').forEach((orbit, index) => {
            const speed = (index + 1) * 0.5;
            orbit.style.transform = `
                translate(-50%, -50%)
                rotateX(${mouseY * 30}deg)
                rotateY(${mouseX * 30}deg)
                rotate(${(Date.now() / 1000 * speed * 10) % 360}deg)
            `;
        });
    });
    
    orbitalSystem.addEventListener('mouseleave', () => {
        document.querySelectorAll('.orbit').forEach(orbit => {
            orbit.style.transform = 'translate(-50%, -50%) rotateX(0) rotateY(0)';
        });
    });
}

// Achievement Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Observe and animate counters
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const metrics = entry.target.querySelectorAll('.metric');
            metrics.forEach(metric => {
                const text = metric.textContent;
                const match = text.match(/\d+/);
                if (match) {
                    const number = parseInt(match[0]);
                    const suffix = text.replace(match[0], '');
                    metric.textContent = '0' + suffix;
                    animateCounter(metric, number);
                }
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.showcase-item').forEach(item => {
    counterObserver.observe(item);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    const sections = document.querySelectorAll('.section');
    const currentSection = Array.from(sections).findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= 100;
    });
    
    if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
        sections[currentSection + 1].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' && currentSection > 0) {
        sections[currentSection - 1].scrollIntoView({ behavior: 'smooth' });
    }
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbowBackground 2s infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbowBackground {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Create celebration
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.textContent = ['🚀', '✨', '🎉', '🌟', '💫'][Math.floor(Math.random() * 5)];
            emoji.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: ${window.innerHeight}px;
                font-size: 30px;
                z-index: 10000;
                pointer-events: none;
                animation: floatUp 3s ease-out forwards;
            `;
            document.body.appendChild(emoji);
            
            setTimeout(() => emoji.remove(), 3000);
        }, i * 50);
    }
    
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes floatUp {
            to {
                transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatStyle);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

console.log('✨ All interactions loaded successfully!');
console.log('🎮 Try the Konami Code for a surprise!');