/**
 * Parosh - Cybersecurity Portfolio
 */

class ParoshPortfolio {
    constructor() {
        this.currentSection = 'home';
        this.projects = [];
        this.init();
    }

    init() {
        this.initTheme();
        this.bindEvents();
        this.setupIntersectionObserver();
        this.setupNavObserver();
        this.generateProjects();
        this.initProjSlider();
        this.initCertSlider();
        this.setCopyrightYear();

        // Handle initial hash routing
        const initialHash = window.location.hash?.substring(1);
        if (initialHash) {
            setTimeout(() => {
                this.scrollToSection(initialHash);
                this.updateActiveNav(initialHash);
            }, 100);
        } else {
            // Trigger animation for home section immediately
            this.animateOnLoad();
        }
    }

    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    setCopyrightYear() {
        const yearElement = document.getElementById('year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    bindEvents() {
        document.getElementById('hamburger-menu')?.addEventListener('click', this.toggleMobileMenu);
        document.getElementById('theme-toggle')?.addEventListener('click', () => this.toggleTheme());
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavClick);
        });
        document.getElementById('contact-form')?.addEventListener('submit', this.handleFormSubmit);
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.smoothScroll);
        });
        window.addEventListener('scroll', this.throttle(this.handleScroll, 16));
        window.addEventListener('hashchange', this.handleHashChange);
    }

    toggleMobileMenu = () => {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger-menu');
        navMenu?.classList.toggle('active');
        hamburger?.classList.toggle('active');
        if (navMenu?.classList.contains('active')) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    }

    handleNavClick = (e) => {
        e.preventDefault();
        const targetSection = e.currentTarget.getAttribute('href')?.substring(1);
        if (targetSection) {
            this.scrollToSection(targetSection);
            this.updateActiveNav(targetSection);
            if (history.pushState) {
                history.pushState(null, '', `#${targetSection}`);
            } else {
                window.location.hash = `#${targetSection}`;
            }

            // Close mobile menu if open
            const navMenu = document.getElementById('nav-menu');
            const hamburger = document.getElementById('hamburger-menu');
            navMenu?.classList.remove('active');
            hamburger?.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 70;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    }

    smoothScroll = (e) => {
        const targetId = e.currentTarget.getAttribute('href')?.substring(1);
        if (targetId && document.getElementById(targetId)) {
            e.preventDefault();
            this.scrollToSection(targetId);
            if (history.pushState) {
                history.pushState(null, '', `#${targetId}`);
            } else {
                window.location.hash = `#${targetId}`;
            }
        }
    }

    handleHashChange = () => {
        const targetId = window.location.hash?.substring(1);
        if (targetId) {
            this.scrollToSection(targetId);
            this.updateActiveNav(targetId);
        }
    }

    updateActiveNav(activeSection) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`[data-section="${activeSection}"]`);
        activeLink?.classList.add('active');
        this.currentSection = activeSection;
    }

    handleScroll = () => {
        this.updateNavbarOnScroll();
    }

    updateNavbarOnScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }



    setupIntersectionObserver() {
        const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    element.classList.add('animate-fade-in-up');
                    element.classList.remove('opacity-0');
                    // Unobserve after animating once
                    this.observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Add opacity-0 class to elements we want to animate
        document.querySelectorAll('.skill-category, .achievement-card, .about-card, .contact-info-card, .contact-form-card, .certifications-slider-container, .projects-slider-container, .resource-promo-card').forEach(el => {
            el.classList.add('opacity-0');
            this.observer.observe(el);
        });
    }

    // Use IntersectionObserver to highlight the active nav link — zero scroll jank.
    setupNavObserver() {
        const sections = ['home', 'about', 'skills', 'projects', 'resources', 'certifications', 'contact'];
        const navObserverOptions = {
            rootMargin: '-40% 0px -55% 0px',
            threshold: 0
        };

        this.navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    this.updateActiveNav(sectionId);
                    if (history.replaceState) {
                        history.replaceState(null, '', `#${sectionId}`);
                    }
                }
            });
        }, navObserverOptions);

        sections.forEach(sectionId => {
            const el = document.getElementById(sectionId);
            if (el) this.navObserver.observe(el);
        });
    }

    generateProjects() {
        const projectsData = [
            {
                title: '🛡 SafeClick - Real-Time Web Threat Detection',
                type: 'Browser Extension Tool',
                status: 'high',
                description: 'Developed a Chrome extension that analyzes websites in real-time to determine their trust score. Detects phishing sites by using threat intelligence databases (PhishTank, URLHaus, OISD) and performs logic operations like domain pattern matching, HTTPS validation, and content security checks.',
                tools: ['JavaScript', 'Chrome APIs', 'PhishTank', 'URLHaus'],
                links: [
                    { text: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/safeclick-website-trust-s/geambhbmldjldilgfjdepieenlpdlilk', icon: 'fab fa-chrome' },
                    { text: 'Source Code', url: 'https://github.com/cypher-21/SafeClick', icon: 'fab fa-github' }
                ]
            },
            {
                title: 'KeySec – Cryptography & Text Toolkit',
                type: 'Modern Web Application',
                status: 'high',
                description: 'A sleek, modern web application designed for cryptographic operations including hashing (MD5, SHA variants), classical ciphers (Vigenère, Caesar), and utilities for text encoding/decoding. Built to simplify cryptographic testing through an intuitive, responsive user interface.',
                tools: ['Next.js 15', 'TypeScript', 'Tailwind', 'CryptoJS', 'Framer Motion'],
                links: [
                    { text: 'Live App', url: 'https://www.keysec.in', icon: 'fas fa-external-link-alt' },
                    { text: 'Source Code', url: 'https://github.com/cypher-21/Keyora', icon: 'fab fa-github' }
                ]
            },
            {
                title: 'HybridRecon X',
                type: 'Bug Bounty Framework',
                status: 'high',
                description: 'A context-aware smart recon platform that fingerprints targets before execution. Unlike traditional tools, it implements intelligent routing to specialized scanners based on detected technologies, incorporates WAF-aware rate limiting, and stateful tracking for ongoing attack surface detection.',
                tools: ['Bash', 'Python', 'Docker', 'Nuclei', 'Subfinder', 'HTTPX'],
                links: [
                    { text: 'Source Code', url: 'https://github.com/cypher-21/HybridReconX', icon: 'fab fa-github' }
                ]
            },
            {
                title: 'Intelligent AI-WAF',
                type: 'AI-driven Security Project',
                status: 'ongoing',
                description: 'An AI-driven Web Application Firewall that augments traditional rule-based filtering with machine learning anomaly detection. It actively learns from live traffic patterns to detect zero-day exploits while minimizing false positives and maintaining low-latency threat mitigation.',
                tools: ['Rule-based Engine', 'ML Models', 'Traffic Analysis', 'Real-time Logging'],
                links: [
                    { text: 'Overview', url: '#', icon: 'fas fa-info-circle' },
                    { text: 'Source Code', url: 'https://github.com/cypher-21/AI-WAF', icon: 'fab fa-github' }
                ]
            },
            {
                title: 'SentinelX',
                type: 'AI Pentesting Assistant',
                status: 'high',
                description: 'An AI-powered assistant designed to streamline and augment penetration testing workflows, enhancing efficiency for security professionals during engagements.',
                tools: ['Python', 'AI/ML'],
                links: [
                    { text: 'Source Code', url: 'https://github.com/cypher-21/SentinelX', icon: 'fab fa-github' }
                ]
            },
            {
                title: 'stegoLSB',
                type: 'Steganography Tool',
                status: 'medium',
                description: 'A Python steganography tool for securely hiding data within innocent-looking images and audio files using Least Significant Bit (LSB) encoding techniques.',
                tools: ['Python', 'Steganography'],
                links: [
                    { text: 'Source Code', url: 'https://github.com/cypher-21/stegoLSB', icon: 'fab fa-github' }
                ]
            }
        ];

        const grid = document.getElementById('projects-slider');
        if (!grid) return;

        grid.innerHTML = '';
        projectsData.forEach((project, index) => {
            const slide = document.createElement('div');
            slide.className = `project-slide ${index === 0 ? 'active' : ''}`;
            const projectCard = this.createProjectCard(project);
            slide.appendChild(projectCard);
            grid.appendChild(slide);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card'; 

        const linksHTML = project.links.map(link =>
            `<a href="${link.url}" class="project-link" target="_blank" rel="noopener noreferrer"><i class="${link.icon}"></i> ${link.text}</a>`
        ).join('');

        const toolsHTML = project.tools.map(tool => `<span class="project-tool">${tool}</span>`).join('');

        card.innerHTML = `
            <div class="project-header">
                <div>
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-type">${project.type}</div>
                </div>
                <div class="project-status ${project.status}">${project.status}</div>
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-tools">
                ${toolsHTML}
            </div>
            <div class="project-footer">
                ${linksHTML}
            </div>
        `;

        return card;
    }

    // Projects Slider Logic
    initProjSlider() {
        this.projSlides = document.querySelectorAll('.project-slide');
        this.projCurrentSlide = 0;
        
        const dotsContainer = document.getElementById('proj-dots');
        if (dotsContainer && this.projSlides.length > 0) {
            dotsContainer.innerHTML = '';
            this.projSlides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
                dot.setAttribute('aria-label', `Go to project ${index + 1}`);
                dot.addEventListener('click', () => this.goToProjSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        // Bind arrows
        document.getElementById('proj-prev')?.addEventListener('click', () => this.slideProj(-1));
        document.getElementById('proj-next')?.addEventListener('click', () => this.slideProj(1));
    }

    slideProj(direction) {
        const total = this.projSlides.length;
        if (total === 0) return;
        this.goToProjSlide((this.projCurrentSlide + direction + total) % total);
    }

    goToProjSlide(index) {
        if (!this.projSlides || this.projSlides.length === 0) return;
        
        // Update active class on slides
        this.projSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        
        // Update active class on dots
        const dots = document.querySelectorAll('#proj-dots .slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        this.projCurrentSlide = index;
    }

    // Certifications Slider Logic
    initCertSlider() {
        this.certSlides = document.querySelectorAll('.cert-slide');
        this.certCurrentSlide = 0;

        const dotsContainer = document.getElementById('cert-dots');
        if (dotsContainer && this.certSlides.length > 0) {
            dotsContainer.innerHTML = '';
            this.certSlides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
                dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                dot.addEventListener('click', () => this.goToCertSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        // Bind arrows
        document.getElementById('cert-prev')?.addEventListener('click', () => this.slideCert(-1));
        document.getElementById('cert-next')?.addEventListener('click', () => this.slideCert(1));

        // Always start at slide 0 to keep JS state, dots, and HTML in sync
        this.goToCertSlide(0);
    }

    slideCert(direction) {
        const total = this.certSlides.length;
        if (total === 0) return;
        this.goToCertSlide((this.certCurrentSlide + direction + total) % total);
    }

    goToCertSlide(index) {
        if (!this.certSlides || this.certSlides.length === 0) return;

        // Update active class on slides
        this.certSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        // Update active class on dots
        const dots = document.querySelectorAll('#cert-dots .slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        this.certCurrentSlide = index;
    }

    handleFormSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        const button = form.querySelector('.btn-submit');
        const originalText = button.innerHTML;
        const statusEl = document.getElementById('contact-status');

        if (statusEl) {
            statusEl.textContent = '';
            statusEl.className = 'form-status';
        }

        button.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
        button.disabled = true;

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        })
            .then(async (response) => {
                if (response.ok) {
                    button.innerHTML = '<i class="fas fa-check"></i> Sent Successfully';
                    if (statusEl) {
                        statusEl.textContent = 'Message sent successfully! I will get back to you shortly.';
                        statusEl.className = 'form-status success';
                    }
                    setTimeout(() => {
                        form.reset();
                        button.innerHTML = originalText;
                        button.disabled = false;
                    }, 3000);
                } else {
                    let errorMsg = 'There was a problem submitting your message. Please try again later.';
                    try {
                        const data = await response.json();
                        if (data && data.errors && data.errors.length) {
                            errorMsg = data.errors.map(e => e.message).join(', ');
                        }
                    } catch (_) { }
                    if (statusEl) {
                        statusEl.textContent = errorMsg;
                        statusEl.className = 'form-status error';
                    }
                    button.innerHTML = originalText;
                    button.disabled = false;
                }
            })
            .catch(() => {
                if (statusEl) {
                    statusEl.textContent = 'Network error. Please check your connection and try again.';
                    statusEl.className = 'form-status error';
                }
                button.innerHTML = originalText;
                button.disabled = false;
            });
    }

    animateOnLoad() {
        const elements = document.querySelectorAll('.hero-text-content');
        elements.forEach((el, index) => {
            el.classList.add('animate-fade-in-up');
        });
    }

    throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new ParoshPortfolio();
});
