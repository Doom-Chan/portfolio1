/* ========================================
   Portfolio — Main Script
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCursorGlow();
    initParticles();
    initNavbar();
    initMobileNav();
    initScrollAnimations();
    initStatsCounter();
    initContactForm();
    initSmoothScroll();
    initTypingEffect();
});

/* ========================================
   Cursor Glow
   ======================================== */
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        glow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
        glow.classList.remove('active');
    });

    function animate() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animate);
    }
    animate();
}

/* ========================================
   Floating Particles
   ======================================== */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const colors = ['#00d4ff', '#7c3aed', '#f472b6', '#34d399'];
    const count = 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (15 + Math.random() * 25) + 's';
        particle.style.animationDelay = (Math.random() * 20) + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.opacity = (0.1 + Math.random() * 0.3);
        container.appendChild(particle);
    }
}

/* ========================================
   Navbar Scroll Effect
   ======================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = 'var(--accent-cyan)';
            }
        });
    }, { passive: true });
}

/* ========================================
   Mobile Navigation
   ======================================== */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
        document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ========================================
   Scroll Animations (Intersection Observer)
   ======================================== */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for sibling elements
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe project cards
    document.querySelectorAll('.project-card').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.15}s`;
        observer.observe(card);
    });

    // Observe skill categories
    document.querySelectorAll('.skill-category').forEach((cat, i) => {
        cat.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(cat);
    });

    // Observe general animate-in elements
    document.querySelectorAll('.animate-in').forEach(el => {
        observer.observe(el);
    });

    // Observe section headers
    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('animate-in');
        observer.observe(header);
    });

    // Observe about highlights
    document.querySelectorAll('.highlight-item').forEach((item, i) => {
        item.classList.add('animate-in');
        item.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(item);
    });

    // Observe contact elements
    document.querySelectorAll('.contact-form, .contact-card').forEach(el => {
        el.classList.add('animate-in');
        observer.observe(el);
    });

    // Observe service cards
    document.querySelectorAll('.service-card').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(card);
    });

    // Observe result cards
    document.querySelectorAll('.result-card').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.15}s`;
        observer.observe(card);
    });
}

/* ========================================
   Stats Counter Animation
   ======================================== */
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (!stats.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

/* ========================================
   Contact Form
   ======================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success state
        const formParent = form.parentElement;
        form.style.display = 'none';

        const success = document.createElement('div');
        success.className = 'form-success';
        success.innerHTML = `
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <h3>Message Sent!</h3>
            <p>Thank you for reaching out. I'll get back to you within 24 hours.</p>
        `;
        formParent.insertBefore(success, form);

        // Reset after 4 seconds
        setTimeout(() => {
            success.remove();
            form.style.display = '';
            form.reset();
        }, 4000);
    });
}

/* ========================================
   Smooth Scrolling
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ========================================
   Typing Effect for Hero
   ======================================== */
function initTypingEffect() {
    const greeting = document.querySelector('.hero-greeting');
    if (!greeting) return;

    const text = greeting.textContent;
    greeting.textContent = '';
    greeting.style.borderRight = '2px solid var(--accent-cyan)';

    let i = 0;
    function type() {
        if (i < text.length) {
            greeting.textContent += text.charAt(i);
            i++;
            setTimeout(type, 80);
        } else {
            // Remove cursor after typing
            setTimeout(() => {
                greeting.style.borderRight = 'none';
            }, 1000);
        }
    }

    // Start after a small delay
    setTimeout(type, 500);
}
