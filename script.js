// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // GSAP Animations
    initAnimations();
    
    // Interactive Elements
    initNavigation();
    initTestimonialSlider();
    initFAQAccordion();
    
    // Smooth scrolling for navigation links
    initSmoothScrolling();
});

// GSAP Animations
function initAnimations() {
    
    // Hero section animations
    gsap.timeline()
        .from(".hero-title h1", {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: "power3.out"
        })
        .from(".freelance-text", {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: "power3.out"
        }, "-=0.8")
        .from(".status-indicator", {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: "power3.out"
        }, "-=0.6")
        .from(".hero-image", {
            duration: 1.2,
            scale: 0.8,
            opacity: 0,
            ease: "power3.out"
        }, "-=1")
        .from(".social-links .social-link", {
            duration: 0.6,
            x: 50,
            opacity: 0,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8");

    // Background text animation
    gsap.to(".hero-bg-text", {
        x: "-10%",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    // Section reveal animations
    gsap.utils.toArray(".section-header").forEach(header => {
        gsap.from(header, {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: "power3.out",
            scrollTrigger: {
                trigger: header,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Capability items stagger animation
    gsap.from(".capability-item", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".capabilities-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // Service items animation
    gsap.from(".service-item", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // Portfolio items animation
    gsap.from(".portfolio-item", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".portfolio-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // Stats counter animation
    gsap.utils.toArray(".stat-number").forEach(stat => {
        let endValue = parseInt(stat.textContent);
        gsap.from(stat, {
            duration: 2,
            textContent: 0,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: stat,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            onUpdate: function() {
                stat.textContent = Math.round(this.targets()[0].textContent) + "+";
            }
        });
    });

    // Awards timeline animation
    gsap.from(".award-item", {
        duration: 0.8,
        x: -100,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".awards-timeline",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // Header hide/show on scroll
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            gsap.to(header, { duration: 0.3, y: -100, ease: "power2.out" });
        } else {
            // Scrolling up
            gsap.to(header, { duration: 0.3, y: 0, ease: "power2.out" });
        }
        lastScrollTop = scrollTop;
    });

    // Parallax effect for hero image
    gsap.to(".hero-image img", {
        y: -50,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetSection,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });

    // Active nav link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current testimonial and activate dot
        if (testimonials[index]) {
            testimonials[index].classList.add('active');
            dots[index].classList.add('active');
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
            stopSlideshow();
            startSlideshow();
        });
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    const slider = document.querySelector('.testimonials-slider');

    slider.addEventListener('touchstart', function(e) {
        startX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                currentSlide = currentSlide > 0 ? currentSlide - 1 : testimonials.length - 1;
                showSlide(currentSlide);
            }
            stopSlideshow();
            startSlideshow();
        }
    }

    // Start slideshow
    startSlideshow();

    // Pause on hover
    slider.addEventListener('mouseenter', stopSlideshow);
    slider.addEventListener('mouseleave', startSlideshow);
}

// FAQ Accordion
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    gsap.to(otherAnswer, {
                        duration: 0.3,
                        height: 0,
                        ease: "power2.out"
                    });
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                gsap.to(answer, {
                    duration: 0.3,
                    height: 0,
                    ease: "power2.out"
                });
            } else {
                item.classList.add('active');
                gsap.set(answer, { height: "auto" });
                gsap.from(answer, {
                    duration: 0.3,
                    height: 0,
                    ease: "power2.out"
                });
            }
        });
    });
}

// Smooth scrolling for all internal links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetElement,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });
}

// Utility function to throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add loading animation
window.addEventListener('load', function() {
    gsap.to('.loading-screen', {
        duration: 0.5,
        opacity: 0,
        pointerEvents: 'none',
        ease: "power2.out"
    });
});

// Add cache control for better performance in development
if (window.location.hostname === 'localhost' || window.location.hostname.includes('replit')) {
    // Disable caching in development
    if ('caches' in window) {
        caches.keys().then(function(names) {
            names.forEach(function(name) {
                caches.delete(name);
            });
        });
    }
}