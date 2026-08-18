// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mainNav = document.querySelector('.main-nav');

// Function to sync mobile menu width with nav width
function syncMenuWidth() {
    if (mainNav && mobileMenu) {
        const navWidth = mainNav.offsetWidth;
        mobileMenu.style.setProperty('--nav-width', `${navWidth}px`);
    }
}

// Sync width on load and resize
window.addEventListener('load', syncMenuWidth);
window.addEventListener('resize', syncMenuWidth);

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        const isActive = mobileMenu.classList.contains('active');
        if (isActive) {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        } else {
            // Sync width before opening
            syncMenuWidth();
            mobileMenu.classList.add('active');
            menuToggle.classList.add('active');
        }
    });

    // Close mobile menu when clicking on a link
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        mobileMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Collapsible sections
document.querySelectorAll('.collapsible').forEach(collapsible => {
    const header = collapsible.querySelector('.collapsible-header');
    header.addEventListener('click', () => {
        collapsible.classList.toggle('active');
    });
});

// ============================================
// CONFIGURACIÓN DE EMAILJS
// ============================================
// IMPORTANTE: Debes configurar EmailJS antes de usar el formulario
// 1. Crea una cuenta en https://www.emailjs.com/
// 2. Crea un Email Service y copia el Service ID
// 3. Crea un Email Template y copia el Template ID
// 4. Obtén tu Public Key desde Account > General
// 5. Reemplaza los valores abajo con tus credenciales
// ============================================

const EMAILJS_CONFIG = {
    PUBLIC_KEY: "YOUR_PUBLIC_KEY",        // Reemplazar con tu Public Key
    SERVICE_ID: "YOUR_SERVICE_ID",        // Reemplazar con tu Service ID
    TEMPLATE_ID: "YOUR_TEMPLATE_ID",      // Reemplazar con tu Template ID
    TO_EMAIL: "franncvj@gmail.com"        // Email destino
};

// Initialize EmailJS
(function() {
    if (EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }
})();

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Check if EmailJS is configured
        if (EMAILJS_CONFIG.PUBLIC_KEY === "YOUR_PUBLIC_KEY" || 
            EMAILJS_CONFIG.SERVICE_ID === "YOUR_SERVICE_ID" || 
            EMAILJS_CONFIG.TEMPLATE_ID === "YOUR_TEMPLATE_ID") {
            alert('⚠️ EmailJS no está configurado. Por favor, configura las credenciales en script.js según las instrucciones en EMAILJS_SETUP.md');
            return;
        }
        
        // Disable button and show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        
        // Get form data
        const formData = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            phone: document.getElementById('phone').value || 'No proporcionado',
            message: document.getElementById('message').value,
            to_email: EMAILJS_CONFIG.TO_EMAIL,
            reply_to: document.getElementById('email').value
        };
        
        // Send email using EmailJS
        emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, formData)
            .then(function(response) {
                console.log('Email enviado exitosamente!', response.status, response.text);
                alert('¡Gracias por tu mensaje! Nos contactaremos pronto.');
                contactForm.reset();
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }, function(error) {
                console.error('Error al enviar email:', error);
                alert('Hubo un error al enviar tu mensaje. Por favor, intenta nuevamente o contáctanos directamente por email.');
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            });
    });
}

// Header stays transparent - no background change on scroll

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            // Remove visible class when element leaves viewport to allow re-animation
            entry.target.classList.remove('visible');
        }
    });
}, observerOptions);

// Observe elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    // Animate section titles
    document.querySelectorAll('.section-title').forEach((title, index) => {
        title.classList.add('fade-in');
        if (index % 2 === 0) {
            title.classList.add('delay-1');
        }
        observer.observe(title);
    });

    // Animate cards
    document.querySelectorAll('.card').forEach((card, index) => {
        card.classList.add('fade-in');
        card.classList.add(`delay-${(index % 4) + 1}`);
        observer.observe(card);
    });

    // Animate collapsible items
    document.querySelectorAll('.collapsible').forEach((item, index) => {
        item.classList.add('fade-in');
        item.classList.add(`delay-${(index % 3) + 1}`);
        observer.observe(item);
    });

    // Animate station cards
    document.querySelectorAll('.station-card').forEach((card, index) => {
        card.classList.add('slide-in-left');
        if (index % 2 === 0) {
            card.classList.add('slide-in-left');
        } else {
            card.classList.remove('slide-in-left');
            card.classList.add('slide-in-right');
        }
        card.classList.add(`delay-${(index % 3) + 1}`);
        observer.observe(card);
    });

    // Animate content text
    document.querySelectorAll('.content-text').forEach((text, index) => {
        text.classList.add('fade-in');
        text.classList.add(`delay-${(index % 2) + 1}`);
        observer.observe(text);
    });

    // Animate buttons
    document.querySelectorAll('.btn').forEach((btn, index) => {
        btn.classList.add('scale-in');
        btn.classList.add(`delay-${(index % 2) + 1}`);
        observer.observe(btn);
    });

    // Animate hero content
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero .subtitle');
    const heroButtons = document.querySelector('.cta-buttons');

    if (heroTitle) {
        heroTitle.classList.add('fade-in');
        observer.observe(heroTitle);
    }
    if (heroSubtitle) {
        heroSubtitle.classList.add('fade-in', 'delay-1');
        observer.observe(heroSubtitle);
    }
    if (heroButtons) {
        heroButtons.classList.add('fade-in', 'delay-2');
        observer.observe(heroButtons);
    }
});

// ============================================
// GSAP ANIMACIONES PREMIUM Y STACKING
// ============================================
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    document.addEventListener("DOMContentLoaded", () => {
        const premiumCards = gsap.utils.toArray('.premium-list-card');
        const operacionSection = document.getElementById('operacion');
        
        premiumCards.forEach((card, index) => {
            // Aseguramos el orden de apilamiento (z-index)
            card.style.zIndex = index + 1;

            // 1. (Animación de entrada eliminada, el contenido ahora es estático)

            // 2. Efecto Stacking NATIVO (Pegamos todas las cards a la misma altura central)
            card.style.position = 'sticky';
            card.style.top = `120px`;

            // 3. Efecto de desaparición paulatina cuando la tarjeta va quedando cubierta
            if (index !== premiumCards.length - 1) {
                gsap.to(card, {
                    scale: 0.85,
                    opacity: 0,     // Se opaca por completo dándole el control visual a la nueva
                    y: -20,         // Un leve desplazamiento arriba para aumentar el efecto 3D
                    transformOrigin: "top center",
                    scrollTrigger: {
                        trigger: premiumCards[index + 1],
                        start: `top bottom`,  // Arranca a desaparecer apenas la siguiente card entra al viewport
                        end: `top 120px`,     // Termina el fade-out cuando la nueva queda fijada
                        scrub: true
                    }
                });
            }
        });
    });
}

