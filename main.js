// ======================================
// MAIN JAVASCRIPT - INTERACTIVE RESUME
// ======================================

// Check if DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    // Loading Screen Management
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        // Simulate loading progress
        let progress = 0;
        const loadingPercent = document.getElementById('loading-percent');
        
        const loadingInterval = setInterval(() => {
            progress += 10;
            if (loadingPercent) {
                loadingPercent.textContent = progress + '%';
            }
            
            if (progress >= 100) {
                clearInterval(loadingInterval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    initializeAnimations();
                }, 500);
            }
        }, 150);
    } else {
        initializeAnimations();
    }
    
    // Initialize all components
    initializeCursor();
    initializeTypewriter();
    initializeNavigation();
    initializeScrollEffects();
    initializeVisualization();
}

// Initialize AI Visualization
function initializeVisualization() {
    const canvas = document.getElementById('ai-visualization');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    let animationType = 'neural';
    let particles = [];
    
    // Create neural network visualization
    function createNeuralNetwork() {
        const nodes = [];
        const layers = 4;
        const nodesPerLayer = 5;
        const layerSpacing = canvas.width / (layers + 1);
        const nodeSpacing = canvas.height / (nodesPerLayer + 1);
        
        for (let i = 0; i < layers; i++) {
            for (let j = 0; j < nodesPerLayer; j++) {
                nodes.push({
                    x: layerSpacing * (i + 1),
                    y: nodeSpacing * (j + 1),
                    radius: 8,
                    connections: []
                });
            }
        }
        
        // Create connections
        for (let i = 0; i < layers - 1; i++) {
            for (let j = 0; j < nodesPerLayer; j++) {
                for (let k = 0; k < nodesPerLayer; k++) {
                    const fromIndex = i * nodesPerLayer + j;
                    const toIndex = (i + 1) * nodesPerLayer + k;
                    nodes[fromIndex].connections.push(toIndex);
                }
            }
        }
        
        return nodes;
    }
    
    // Create particles
    function createParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 3 + 1
            });
        }
    }
    
    let nodes = createNeuralNetwork();
    createParticles();
    
    // Animation loop
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (animationType === 'neural') {
            drawNeuralNetwork();
        } else if (animationType === 'particles') {
            drawParticles();
        } else if (animationType === 'waves') {
            drawWaves();
        } else if (animationType === 'fractal') {
            drawFractal();
        }
        
        requestAnimationFrame(animate);
    }
    
    function drawNeuralNetwork() {
        // Draw connections
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        nodes.forEach(node => {
            node.connections.forEach(targetIndex => {
                const target = nodes[targetIndex];
                ctx.beginPath();
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(target.x, target.y);
                ctx.stroke();
            });
        });
        
        // Draw nodes
        nodes.forEach(node => {
            const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius);
            gradient.addColorStop(0, 'rgba(0, 255, 255, 1)');
            gradient.addColorStop(1, 'rgba(255, 0, 255, 0.5)');
            
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        });
    }
    
    function drawParticles() {
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 255, 0.8)';
            ctx.fill();
        });
    }
    
    function drawWaves() {
        const time = Date.now() * 0.001;
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x += 5) {
                const y = canvas.height / 2 + Math.sin((x * 0.01) + time + (i * 0.5)) * 50;
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }
    }
    
    function drawFractal() {
        const time = Date.now() * 0.0001;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        ctx.strokeStyle = 'rgba(255, 0, 255, 0.5)';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI * 2 / 6) * i + time;
            const radius = 100;
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + Math.cos(angle) * radius,
                centerY + Math.sin(angle) * radius
            );
            ctx.stroke();
        }
    }
    
    // Make changeVisualization globally available
    window.changeVisualization = function(type) {
        animationType = type;
        if (type === 'particles') {
            createParticles();
        } else if (type === 'neural') {
            nodes = createNeuralNetwork();
        }
        console.log('Visualization changed to:', type);
    };
    
    animate();
}

// Initialize Cursor
function initializeCursor() {
    const cursorOuter = document.querySelector('.cursor-outer');
    const cursorInner = document.querySelector('.cursor-inner');
    const cursorTrail = document.querySelector('.cursor-trail');
    
    if (!cursorOuter || !cursorInner || !cursorTrail) return;
    
    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            cursorOuter.style.left = e.clientX - 20 + 'px';
            cursorOuter.style.top = e.clientY - 20 + 'px';
            
            cursorInner.style.left = e.clientX + 'px';
            cursorInner.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorTrail.style.left = e.clientX - 10 + 'px';
                cursorTrail.style.top = e.clientY - 10 + 'px';
            }, 100);
        });
    });
    
    // Hover effects
    document.querySelectorAll('a, button, .nav-item').forEach(elem => {
        elem.addEventListener('mouseenter', () => {
            cursorOuter.style.transform = 'scale(1.5)';
            cursorOuter.style.borderColor = 'var(--primary-magenta)';
        });
        
        elem.addEventListener('mouseleave', () => {
            cursorOuter.style.transform = 'scale(1)';
            cursorOuter.style.borderColor = 'var(--primary-cyan)';
        });
    });
}

// Initialize Typewriter Effect
function initializeTypewriter() {
    const typewriterTexts = [
        'AI Creative Director',
        'Digital Alchemist',
        'Future Architect',
        'Viral Content Creator',
        'Innovation Catalyst',
        'Tech Visionary'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');
    
    if (!typewriterElement) return;
    
    function typeWriter() {
        const currentText = typewriterTexts[textIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typewriterTexts.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeWriter, typeSpeed);
    }
    
    setTimeout(typeWriter, 1000);
}

// Initialize Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetSection = item.getAttribute('data-section');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Active navigation on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === current) {
                item.classList.add('active');
            }
        });
    });
}

// Initialize Scroll Effects
function initializeScrollEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-cube');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px) rotateX(${scrolled * 0.1}deg) rotateY(${scrolled * 0.1}deg)`;
        });
    });
}

// Initialize Animations
function initializeAnimations() {
    // Animate skill bars
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    if (skillBars.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const percent = entry.target.getAttribute('data-percent');
                    entry.target.style.setProperty('--percent', percent + '%');
                    entry.target.style.width = percent + '%';
                }
            });
        }, observerOptions);
        
        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    }
    
    // Animate timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 200);
                }
            });
        }, observerOptions);
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px)';
            item.style.transition = 'all 0.6s ease-out';
            timelineObserver.observe(item);
        });
    }
}

// Global scroll function
window.scrollToSection = function(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Contact form interaction
window.initiateContact = function() {
    try {
        // Create quantum effect
        const button = event.target.closest('.plasma-button');
        if (!button) {
            window.location.href = 'mailto:jsg5080@gmail.com?subject=원펀치 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
            return;
        }
        
        const rect = button.getBoundingClientRect();
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'var(--primary-cyan)';
        ripple.style.borderRadius = '50%';
        ripple.style.left = rect.left + rect.width / 2 - 10 + 'px';
        ripple.style.top = rect.top + rect.height / 2 - 10 + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'expandRipple 1s ease-out';
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 1000);
        
        // Open email client
        setTimeout(() => {
            window.location.href = 'mailto:jsg5080@gmail.com?subject=원펀치 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
        }, 300);
    } catch (e) {
        console.error('Contact initiation error:', e);
        window.location.href = 'mailto:jsg5080@gmail.com?subject=원펀치 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
    }
}

// Add expanding ripple animation
if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
        @keyframes expandRipple {
            to {
                width: 500px;
                height: 500px;
                margin-left: -250px;
                margin-top: -250px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Log initialization
console.log('🚀 Interactive Resume Initialized');
console.log('💫 Created with passion by JSG AI Creative System');