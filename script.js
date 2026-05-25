// ========== CURSOR GLOW ==========
document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.cursor-glow');
    if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }
});

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ========== MOBILE NAV TOGGLE ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ========== NAV ACTIVE LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
});

// ========== TYPING EFFECT ==========
const roles = [
    'Fullstack Developer',
    'GIS Enthusiast',
    'Laravel Developer',
    'UI/UX Designer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');
const typeSpeed = 80;
const deleteSpeed = 40;
const pauseTime = 2000;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, pauseTime);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 300);
        return;
    }

    setTimeout(typeEffect, isDeleting ? deleteSpeed : typeSpeed);
}

typeEffect();

// ========== SCROLL REVEAL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and their children
document.querySelectorAll('.section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
    
    section.querySelectorAll('.about-card, .skill-category, .timeline-item, .project-card, .contact-item').forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.1}s`;
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// ========== CONTACT FORM (PLACEHOLDER) ==========
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
        setTimeout(() => {
            btn.innerHTML = original;
            btn.disabled = false;
            e.target.reset();
        }, 2000);
    }, 1500);
});

// ========== DOWNLOAD CV (PLACEHOLDER) ==========
document.getElementById('downloadCV')?.addEventListener('click', (e) => {
    e.preventDefault();
    alert('CV PDF akan segera tersedia. Untuk saat ini, silakan hubungi saya langsung.');
});

// ========== SMOOTH REVEAL ON LOAD ==========
window.addEventListener('load', () => {
    document.querySelector('.hero-content')?.classList.add('visible');
});

// Initialize hero content
document.querySelector('.hero-content')?.classList.add('fade-in');
