// ==========================================
// MAIN JAVASCRIPT - INTERACTIVE RESUME
// ==========================================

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
        // If no loading screen, initialize immediately
        initializeAnimations();
    }
    
    // Initialize all components
    initializeCursor();
    initializeTypewriter();
    initializeNavigation();
    initializeScrollEffects();
    initializeInteractions();
}

// Initialize Cursor
function initializeCursor() {
    const cursorOuter = document.querySelector('.cursor-outer');
    const cursorInner = document.querySelector('.cursor-inner');
    const cursorTrail = document.querySelector('.cursor-trail');
    
    if (!cursorOuter || !cursorInner || !cursorTrail) {
        console.warn('Custom cursor elements not found');
        return;
    }
    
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
    
    // Hover effects for interactive elements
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
    
    if (!typewriterElement) {
        console.warn('Typewriter element not found');
        return;
    }
    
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
    
    // Start typewriter effect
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
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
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
    // Parallax effect for floating elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-cube');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px) rotateX(${scrolled * 0.1}deg) rotateY(${scrolled * 0.1}deg)`;
        });
    });
    
    // Performance optimization - Throttle scroll events
    let ticking = false;
    function updateOnScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Update animations based on scroll
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', updateOnScroll);
}

// Initialize Interactions
function initializeInteractions() {
    // Add glitch effect on hover for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', () => {
            heroTitle.style.animation = 'glitchAnimation 0.3s infinite';
        });
        
        heroTitle.addEventListener('mouseleave', () => {
            heroTitle.style.animation = 'glitchAnimation 2s infinite';
        });
    }
}

// Global scroll function
window.scrollToSection = function(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Initialize animations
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

// Contact form interaction
window.initiateContact = function() {
    try {
        // Create quantum effect
        const button = event.target.closest('.plasma-button');
        if (!button) {
            window.location.href = 'mailto:jsg5080@gmail.com?subject=원퍼센트 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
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
            window.location.href = 'mailto:jsg5080@gmail.com?subject=원퍼센트 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
        }, 300);
    } catch (e) {
        console.error('Contact initiation error:', e);
        window.location.href = 'mailto:jsg5080@gmail.com?subject=원퍼센트 AI Creative Director 포지션 문의&body=안녕하세요, 전서기님의 포트폴리오를 보고 연락드립니다.';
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

// Placeholder for visualization change
window.changeVisualization = function(type) {
    console.log('Changing visualization to:', type);
    // This can be implemented with actual canvas visualizations if needed
}

// Log initialization
console.log('🚀 Interactive Resume Initialized');
console.log('💫 Created with passion by JSG AI Creative System');