document.addEventListener('DOMContentLoaded', () => {

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-fade-up');
    animatedElements.forEach(el => observer.observe(el));

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu first
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileToggle.querySelector('i').classList.remove('fa-times');
                    mobileToggle.querySelector('i').classList.add('fa-bars');
                }

                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- SPARKLES PARTICLE EFFECT ---
    // Mimicking the "SparklesCore" component behavior
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("sparkles-container", {
            fullScreen: { enable: false },
            background: { color: { value: "transparent" } },
            fpsLimit: 120,
            interactivity: {
                events: {
                    onClick: { enable: true, mode: "push" },
                    onHover: { enable: false, mode: "repulse" },
                    resize: true
                },
                modes: {
                    push: { quantity: 4 },
                    repulse: { distance: 200, duration: 0.4 }
                }
            },
            particles: {
                number: {
                    value: 120, // Increase for density
                    density: {
                        enable: true,
                        area: 800
                    }
                },
                color: {
                    value: "#ffffff"
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: { min: 0.1, max: 0.8 },
                    animation: {
                        enable: true,
                        speed: 1,
                        sync: false
                    }
                },
                size: {
                    value: { min: 1, max: 3 },
                    animation: {
                        enable: true,
                        speed: 2,
                        sync: false
                    }
                },
                move: {
                    enable: true,
                    speed: { min: 0.1, max: 1 },
                    direction: "none",
                    random: false,
                    straight: false,
                    outModes: { default: "out" },
                }
            },
            detectRetina: true
        });
    }
    // --- CONTACT MODAL LOGIC ---
    const modal = document.getElementById('contact-modal');
    const closeBtn = document.querySelector('.modal-close');
    const contactLinks = document.querySelectorAll('a[href="#contact"]');
    // Also select buttons that look like they should start a project
    const ctaButtons = document.querySelectorAll('.btn-primary');

    function openModal(e) {
        e.preventDefault();
        e.stopPropagation(); // Stop other scroll handlers

        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileToggle) {
                    const icon = mobileToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Attach to nav "Contact" link
    contactLinks.forEach(link => {
        link.addEventListener('click', openModal);
    });

    // Attach to specific CTA buttons 
    ctaButtons.forEach(btn => {
        // Check if it's a contact or consultation button
        const text = btn.innerText.toLowerCase();
        if (text.includes('free consultation') || text.includes('start a project') || text.includes('talk')) {
            btn.addEventListener('click', openModal);
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        // Close on click outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- 7. Application Modal Logic ---
    const appModal = document.getElementById('application-modal');
    const appCloseBtn = document.querySelector('.app-modal-close');
    const applyButtons = document.querySelectorAll('.apply-btn');
    const appForm = document.querySelector('.application-form');

    function openAppModal(e) {
        e.preventDefault();
        e.stopPropagation();

        const jobTitle = this.getAttribute('data-job') || 'General Application';

        // Update Modal Content
        const titleEl = document.getElementById('modal-job-title');
        const hiddenInput = document.getElementById('app-hidden-position');

        if (titleEl) titleEl.innerText = jobTitle;
        if (hiddenInput) hiddenInput.value = jobTitle;

        if (appModal) {
            appModal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            const mobileToggle = document.querySelector('.mobile-toggle');
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileToggle) {
                    const icon = mobileToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    }

    function closeAppModal() {
        if (appModal) {
            appModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Attach listeners
    applyButtons.forEach(btn => {
        btn.addEventListener('click', openAppModal);
    });

    if (appCloseBtn) {
        appCloseBtn.addEventListener('click', closeAppModal);
    }

    if (appModal) {
        appModal.addEventListener('click', (e) => {
            if (e.target === appModal) {
                closeAppModal();
            }
        });
    }

    // Application Form Submission
    if (appForm) {
        appForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Applying...';
            submitBtn.disabled = true;

            const templateParams = {
                from_name: this.querySelector('input[placeholder="Full Name"]').value,
                from_email: this.querySelector('input[placeholder="Email Address"]').value,
                phone: this.querySelector('input[placeholder="Phone Number"]').value,
                portfolio_url: this.querySelector('input[placeholder="Portfolio / LinkedIn URL"]').value,
                cover_letter: this.querySelector('textarea').value,
                job_position: this.querySelector('#app-hidden-position').value
            };

            // Check if emailjs is loaded
            if (typeof emailjs !== 'undefined') {
                emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                    .then(function () {
                        alert('Application Submitted Successfully! We will review it shortly.');
                        submitBtn.innerText = 'Applied!';
                        appForm.reset();
                        setTimeout(() => {
                            closeAppModal();
                            submitBtn.innerText = originalText;
                            submitBtn.disabled = false;
                        }, 2000);
                    }, function (error) {
                        console.error('FAILED...', error);
                        console.log('Template Params:', templateParams);
                        alert('Failed to send application. Please email us directly at cumas.servies@gmail.com');
                        submitBtn.innerText = originalText;
                        submitBtn.disabled = false;
                    });
            } else {
                console.warn('EmailJS not loaded. Simulating success.');
                setTimeout(() => {
                    alert('Application "Submitted" (Simulation - EmailJS keys missing)');
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    closeAppModal();
                }, 1000);
            }
        });
    }

});
