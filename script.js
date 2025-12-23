/**
 * Parosh - Ethical Hacker Portfolio
 */

class ParoshPortfolio {
    constructor() {
        this.isLoading = true;
        this.currentSection = 'home';
        this.projects = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadingSequence();
        this.setupIntersectionObserver();
        this.generateProjects();
        this.typewriterEffect();
    }

    bindEvents() {
        document.getElementById('hamburger-menu')?.addEventListener('click', this.toggleMobileMenu);
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavClick);
        });
        document.getElementById('contact-form')?.addEventListener('submit', this.handleFormSubmit);
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.smoothScroll);
        });
        window.addEventListener('scroll', this.throttle(this.handleScroll, 16));
        window.addEventListener('load', this.handleWindowLoad);
        window.addEventListener('resize', this.debounce(this.handleResize, 250));
        window.addEventListener('hashchange', this.handleHashChange);
    }

    loadingSequence() {
        const loadingScreen = document.getElementById('loading-screen');
        const messages = [
            'Initializing Kali Linux environment...',
            'Loading penetration testing tools...',
            'Scanning network topology...',
            'Establishing secure connection...',
            'Portfolio deployment complete!'
        ];

        let messageIndex = 0;
        const loadingText = document.querySelector('.loading-text');

        const showNextMessage = () => {
            if (messageIndex < messages.length) {
                const p = document.createElement('p');
                p.innerHTML = `<span class="prompt">parosh@sec:~$</span> ${messages[messageIndex]}`;
                loadingText.appendChild(p);
                messageIndex++;
                setTimeout(showNextMessage, 800);
            } else {
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    this.isLoading = false;
                    this.animateOnLoad();
                    const initialHash = window.location.hash?.substring(1);
                    if (initialHash) {
                        // Ensure scroll happens after layout is ready
                        setTimeout(() => {
                            this.scrollToSection(initialHash);
                            this.updateActiveNav(initialHash);
                        }, 0);
                    }
                }, 1000);
            }
        };

        setTimeout(showNextMessage, 1000);
    }

    typewriterEffect() {
        const missionTextContainer = document.getElementById('mission-text');
        const missionText = missionTextContainer?.querySelector('.text');
        const missions = [
            'Securing Digital Infrastructure Through Ethical Hacking',
            'Identifying Vulnerabilities Before Attackers Exploit Them',
            'Building Robust Defense Systems For The Future',
            'Penetration Testing For A Safer Cyber World',
            'Think Like An Attacker, Defend Like A Guardian',
            'Always Striving For Improvement and Innovation'
        ];

        let missionIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const type = () => {
            const currentMission = missions[missionIndex];

            if (isDeleting) {
                missionText.textContent = currentMission.substring(0, charIndex - 1);
                charIndex--;
            } else {
                missionText.textContent = currentMission.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentMission.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                missionIndex = (missionIndex + 1) % missions.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        };

        if (missionText) {
            setTimeout(type, 2000);
        }
    }

    toggleMobileMenu = () => {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger-menu');
        navMenu?.classList.toggle('active');
        hamburger?.classList.toggle('active');
        // Prevent background scrolling when mobile menu is open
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
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href')?.substring(1);
        if (targetId) {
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
        this.updateActiveNavOnScroll();
    }

    updateNavbarOnScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    updateActiveNavOnScroll() {
        const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];
        let current = '';

        sections.forEach(sectionId => {
            const element = document.getElementById(sectionId);
            if (element) {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    current = sectionId;
                }
            }
        });

        if (current && current !== this.currentSection) {
            this.updateActiveNav(current);
            if (history.replaceState) {
                history.replaceState(null, '', `#${current}`);
            } else {
                window.location.hash = `#${current}`;
            }
        }
    }

    handleWindowLoad = () => {
        this.animateSkillBars();
    }

    handleResize = () => {
        // Handle responsive adjustments
    }

    setupIntersectionObserver() {
        const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    if (element.classList.contains('skill-category')) {
                        element.classList.add('animate-fadeInUp');
                        this.animateSkillBarsInView(element);
                    } else if (element.classList.contains('project-card')) {
                        element.classList.add('animate-slideInLeft');
                    } else if (element.classList.contains('cert-card')) {
                        element.classList.add('animate-slideInRight');
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.skill-category, .project-card, .cert-card').forEach(el => {
            observer.observe(el);
        });
    }

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                setTimeout(() => { bar.style.width = width + '%'; }, 500);
            }
        });
    }

    animateSkillBarsInView(container) {
        const skillBars = container.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            if (width) {
                setTimeout(() => { bar.style.width = width + '%'; }, index * 100);
            }
        });
    }


    generateProjects() {
        const projectsData = [
            {
                title: '🛡 SafeClick - Real-Time Web Threat Detection & Protection',
                type: 'Website Trust Scanner (Browser Extension)',
                status: 'high',
                description: 'Developed a Chrome extension that analyzes websites in real time to determine their trust score. Detects phishing sites by using threat intelligence databases (PhishTank, URLHaus, OISD) and logic operations like domain patterns, keywords, HTTPS validation, and content security checks.',
                tags: ['Phishing Detection', 'Threat Intelligence', 'Real-time Analysis', 'URL Reputation'],
                tools: ['JavaScript', 'Chrome Extension APIs', 'PhishTank', 'URLHaus', 'OISD'],
                impact: 'High',
                links: [
                    { text: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/safeclick-website-trust-s/geambhbmldjldilgfjdepieenlpdlilk', icon: 'fas fa-chrome' },
                    { text: 'Repository', url: 'https://github.com/cypher-21/SafeClick', icon: 'fas fa-code' }
                ]
            },
            {
                title: 'Keyora – Cryptography & Text Utility Toolkit',
                type: 'Modern Web App for Crypto and Text Operations',
                status: 'high',
                description: 'A sleek, modern web application inspired by CyberChef, designed for cryptographic and text-based operations including hashing (MD5, SHA variants), classical ciphers (Vigenère, Caesar), and utilities for text analysis and encoding/decoding. Built to simplify cryptographic learning and testing through an intuitive, responsive UI.',
                tags: ['Cryptography', 'Encoding/Decoding', 'Text Utilities', 'Learning Tool'],
                tools: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'CryptoJS', 'Radix UI', 'Lucide Icons'],
                impact: 'High',
                links: [
                    { text: 'Live Demo', url: 'https://keyora.vercel.app', icon: 'fas fa-play' },
                    { text: 'Repository', url: 'https://github.com/cypher-21/Keyora', icon: 'fas fa-code' }
                ]
            },
            {
                title: 'HybridRecon X – Bug Bounty & Pentesting Framework',
                type: 'Bug Bounty / Red Team Tooling',
                status: 'high',
                description: 'A smart recon platform that thinks before it attacks. Unlike traditional "spray-and-pray" tools, HybridRecon X implements Context-Aware Intelligence with fingerprinting, smart routing to specialized scanners, WAF-aware rate limiting, and stateful scan tracking for new asset detection.',
                tags: ['Bug Bounty', 'Reconnaissance', 'Fingerprinting', 'WAF Detection', 'CMS Scanning', 'Smart Router'],
                tools: ['Bash', 'Python', 'Docker', 'Nuclei', 'FFUF', 'Subfinder', 'HTTPX', 'WPScan', 'SQLMap', 'Amass'],
                impact: 'High',
                features: [
                    'Fingerprint First - Identifies tech stack, CMS, WAF, and OS before attacking',
                    'Smart Routing - Routes targets to specialized scanners based on detected technologies',
                    'WAF-Aware - Automatically adjusts rate limits when Cloudflare/Akamai detected',
                    'Stateful - Tracks scans over time, enables diffing for new asset detection'
                ],
                links: [
                    { text: 'Repository', url: 'https://github.com/cypher-21/HybridReconX', icon: 'fas fa-code' }
                ]
            },
            {
                title: 'Intelligent Web Application Firewall (AI-WAF)',
                type: 'Hackathon Project — AI-driven Security',
                status: 'ongoing',
                description: 'An AI-driven WAF that augments traditional rule-based filtering with ML-powered anomaly detection and adaptive threat intelligence. Targets zero-day patterns while minimizing false positives and maintaining low-latency protection.',
                tags: ['WAF', 'OWASP Top 10', 'Anomaly Detection', 'Threat Intelligence', 'Zero-day'],
                tools: ['Rule-based Engine', 'ML Models', 'Real-time Scoring', 'Dashboard & Logging'],
                impact: 'High',
                features: [
                    'Hybrid detection: signatures + ML for zero-days',
                    'Adaptive learning from live traffic patterns',
                    'Real-time decisions: block, allow, challenge',
                    'Centralized logs and analytics dashboard'
                ],
                links: [
                    { text: 'Overview', url: '#', icon: 'fas fa-info-circle' },
                    { text: 'Repository', url: 'https://github.com/cypher-21/AI-WAF.git', icon: 'fas fa-code' }
                ]
            }
        ];

        const projectsGrid = document.getElementById('projects-grid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = '';
        projectsData.forEach((project, index) => {
            const projectCard = this.createProjectCard(project);
            projectsGrid.appendChild(projectCard);
            setTimeout(() => { projectCard.classList.add('animate-fadeInUp'); }, index * 100);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';

        const linksHTML = project.links.map(link =>
            `<a href="${link.url}" class="project-link" target="_blank" rel="noopener noreferrer"><i class="${link.icon}"></i> ${link.text}</a>`
        ).join('');

        const tagsHTML = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');
        const toolsHTML = project.tools.map(tool => `<span class="project-tool">${tool}</span>`).join('');
        const rewardHTML = project.reward ? `<div class="project-reward"><i class="fas fa-trophy"></i> ${project.reward}</div>` : '';

        card.innerHTML = `
            <div class="project-header">
                <div>
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-type">${project.type}</div>
                </div>
                <div class="project-status ${project.status}">${project.status}</div>
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">${tagsHTML}</div>
            <div class="project-tools">
                <strong>Tools Used:</strong>
                <div class="tools-list">${toolsHTML}</div>
            </div>
            <div class="project-impact">
                <strong>Impact Level:</strong> <span class="impact-level ${project.impact.toLowerCase()}">${project.impact}</span>
            </div>
            ${rewardHTML}
            <div class="project-links">${linksHTML}</div>
        `;

        return card;
    }

    handleFormSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        this.simulateFormSubmission(data, form);
    }

    simulateFormSubmission(data, form) {
        const button = form.querySelector('.btn-submit');
        const originalText = button.innerHTML;
        const statusEl = document.getElementById('contact-status');
        if (statusEl) { statusEl.textContent = ''; statusEl.className = 'form-status'; }

        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Establishing Connection...';
        button.disabled = true;

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        })
            .then(async (response) => {
                if (response.ok) {
                    button.innerHTML = '<i class="fas fa-check"></i> Connection Established!';
                    button.style.background = 'linear-gradient(135deg, var(--accent-green), var(--accent-green))';
                    this.showNotification('Message sent successfully! Parosh will respond within 24 hours.', 'success');
                    if (statusEl) { statusEl.textContent = 'Message sent successfully! I will get back to you shortly.'; statusEl.className = 'form-status success'; }
                    setTimeout(() => {
                        form.reset();
                        button.innerHTML = originalText;
                        button.disabled = false;
                        button.style.background = '';
                    }, 2000);
                } else {
                    let errorMsg = 'There was a problem submitting your message. Please try again later.';
                    try {
                        const data = await response.json();
                        if (data && data.errors && data.errors.length) {
                            errorMsg = data.errors.map(e => e.message).join(', ');
                        }
                    } catch (_) { }
                    this.showNotification(errorMsg, 'info');
                    if (statusEl) { statusEl.textContent = errorMsg; statusEl.className = 'form-status error'; }
                    button.innerHTML = originalText;
                    button.disabled = false;
                    button.style.background = '';
                }
            })
            .catch(() => {
                this.showNotification('Network error. Please check your connection and try again.', 'info');
                if (statusEl) { statusEl.textContent = 'Network error. Please check your connection and try again.'; statusEl.className = 'form-status error'; }
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.background = '';
            });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i><span>${message}</span>`;

        Object.assign(notification.style, {
            position: 'fixed', top: '20px', right: '20px',
            background: type === 'success' ? '#00ff41' : '#00d9ff',
            color: '#0a0a0a', padding: '15px 20px', borderRadius: '8px',
            zIndex: '10000', fontSize: '14px', fontWeight: '600',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            transform: 'translateX(400px)', transition: 'transform 0.3s ease',
            fontFamily: 'Fira Code, monospace', display: 'flex',
            alignItems: 'center', gap: '10px'
        });

        document.body.appendChild(notification);
        setTimeout(() => { notification.style.transform = 'translateX(0)'; }, 100);
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    animateOnLoad() {
        const elements = document.querySelectorAll('.hero-content, .social-links');
        elements.forEach((el, index) => {
            setTimeout(() => { el.classList.add('animate-fadeInUp'); }, index * 200);
        });
    }

    debounce(func, wait) {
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
