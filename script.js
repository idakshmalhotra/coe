// ========================================
// PETRONET COE - INTERACTIVE FEATURES
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initNavbarScroll();
    initAnimateOnScroll();
    initViewToggle();
    initCounterAnimation();
    initCardInteractions();
});

// ========================================
// SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// NAVBAR SCROLL EFFECTS
// ========================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow on scroll
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        // Highlight active nav link
        highlightActiveSection();
        
        lastScroll = currentScroll;
    });
}

function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let currentSection = '';
    const scrollPosition = window.pageYOffset + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ========================================
// ANIMATE ON SCROLL
// ========================================

function initAnimateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.domain-card, .innovation-card, .infra-card, .project-card, .collab-card, .impact-card, .sandbox-card, .pillar');
    
    animateElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        observer.observe(element);
    });
}

// Add animation class
const style = document.createElement('style');
style.textContent = `
    .aos-animate {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ========================================
// VIEW TOGGLE (Grid/List)
// ========================================

function initViewToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const domainsGrid = document.querySelector('.domains-grid');
    
    if (!toggleButtons.length || !domainsGrid) return;
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (this.textContent === 'List') {
                domainsGrid.style.gridTemplateColumns = '1fr';
            } else {
                domainsGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(350px, 1fr))';
            }
        });
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number, .impact-number');
    
    const animateCounter = (element) => {
        const target = element.textContent;
        
        // Check if it's a number
        const numericValue = parseInt(target.replace(/\D/g, ''));
        
        if (isNaN(numericValue)) return;
        
        const duration = 2000;
        const increment = numericValue / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < numericValue) {
                element.textContent = Math.floor(current) + (target.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ========================================
// CARD INTERACTIONS
// ========================================

function initCardInteractions() {
    // Progress bar animations
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
            }
        });
    }, observerOptions);
    
    progressBars.forEach(bar => observer.observe(bar));
    
    // Card action buttons
    const cardActions = document.querySelectorAll('.card-action');
    
    cardActions.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left - 10) + 'px';
            ripple.style.top = (e.clientY - rect.top - 10) + 'px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// ========================================
// ENERGY GRID ANIMATION (Hero)
// ========================================

function initEnergyGrid() {
    const gridCircle = document.querySelector('.grid-circle');
    
    if (!gridCircle) return;
    
    // Add pulsing effect
    setInterval(() => {
        gridCircle.style.boxShadow = `
            0 0 60px var(--neon-green-glow),
            inset 0 0 60px var(--neon-green-glow)
        `;
        
        setTimeout(() => {
            gridCircle.style.boxShadow = `
                0 0 40px var(--neon-green-glow),
                inset 0 0 40px var(--neon-green-glow)
            `;
        }, 1000);
    }, 2000);
}

// Initialize energy grid after DOM load
setTimeout(initEnergyGrid, 500);

// ========================================
// PORTAL BUTTON INTERACTION
// ========================================

const portalBtn = document.querySelector('.portal-btn');

if (portalBtn) {
    portalBtn.addEventListener('click', function() {
        alert('Portal authentication system coming soon!\n\nThis feature will provide secure access to the Energy AI Sandbox and research resources.');
    });
}

// ========================================
// SANDBOX BUTTONS
// ========================================

const sandboxBtns = document.querySelectorAll('.sandbox-btn');

sandboxBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.textContent.trim();
        alert(`${action}\n\nThis sandbox feature is currently in development. Students and researchers will soon be able to access GPU-accelerated environments for energy AI research.`);
    });
});

// ========================================
// ACCESS BUTTON
// ========================================

const accessBtn = document.querySelector('.access-btn');

if (accessBtn) {
    accessBtn.addEventListener('click', function() {
        alert('Sandbox Access Application\n\nTo apply for sandbox access:\n\n1. Must be enrolled at MSIT or affiliated research institution\n2. Complete online application form\n3. Receive faculty approval\n4. Attend orientation session\n\nContact: petronetlab@gmail.com');
    });
}

// ========================================
// NEWSLETTER FORM
// ========================================

const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const input = this.querySelector('.newsletter-input');
        const email = input.value;
        
        if (email && email.includes('@')) {
            alert(`Thank you for subscribing!\n\n${email} has been added to our intelligence feed.\n\nYou'll receive updates about:\n• Research publications\n• Technical breakthroughs\n• Industry collaborations\n• Lab access opportunities`);
            input.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', (e) => {
    // Press 'H' to go to top
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Press 'R' to go to research
    if (e.key === 'r' || e.key === 'R') {
        const research = document.querySelector('#research');
        if (research) {
            research.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'I' to go to innovation
    if (e.key === 'i' || e.key === 'I') {
        const innovation = document.querySelector('#innovation');
        if (innovation) {
            innovation.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ========================================
// PERFORMANCE MONITORING (Console Log)
// ========================================

console.log('%c⚡ PETRONET COE - SYSTEM OPERATIONAL', 'background: #00ff88; color: #000; font-size: 16px; font-weight: bold; padding: 10px;');
console.log('%cEngineering Intelligent Energy Systems', 'color: #00ff88; font-size: 12px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #8a94a0;');
console.log('%cKeyboard Shortcuts:', 'color: #c0c8d0; font-weight: bold;');
console.log('%c  H - Home', 'color: #8a94a0;');
console.log('%c  R - Research', 'color: #8a94a0;');
console.log('%c  I - Innovation', 'color: #8a94a0;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #8a94a0;');

// ========================================
// PAGE LOAD PERFORMANCE
// ========================================

window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`%c✓ Page loaded in ${Math.round(loadTime)}ms`, 'color: #00ff88;');
});
