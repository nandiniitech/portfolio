document.addEventListener('DOMContentLoaded', () => {
    
    /* -----------------------------------------
       Theme Toggling (Light / Dark)
       ----------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Re-trigger dashboard animations to adapt to new theme colors if active
        const activeTab = document.querySelector('.dash-tab.active');
        if (activeTab) {
            triggerChartAnimation(activeTab.getAttribute('data-tab'));
        }
    });

    /* -----------------------------------------
       Mobile Navigation Menu
       ----------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* -----------------------------------------
       Scroll Progress & Navbar Shrinking
       ----------------------------------------- */
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        // Navbar scroll styling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scroll progress bar indicator
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const scrollPercentage = (window.scrollY / totalScroll) * 100;
            scrollProgressBar.style.width = `${scrollPercentage}%`;
        }
    });

    /* -----------------------------------------
       Active Navigation Tracking on Scroll
       ----------------------------------------- */
    const sections = document.querySelectorAll('section');
    
    const navObserverOptions = {
        root: null,
        threshold: 0.25,
        rootMargin: '0px'
    };
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);
    
    sections.forEach(section => {
        navObserver.observe(section);
    });

    /* -----------------------------------------
       Hero Typing Animation
       ----------------------------------------- */
    const typingText = document.getElementById('typing-text');
    const roles = [
       "Student from Chandigarh University",
        "Data Analyst Aspirant",
        "BCA & MCA Scholar"
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeDelay = 2000; // Wait time at full text
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500; // Brief delay before typing next word
        }
        
        setTimeout(type, typeDelay);
    }
    
    if (typingText) {
        setTimeout(type, 1000);
    }

    /* -----------------------------------------
       Scroll Reveal Animations
       ----------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserverOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                
                // If it's the about section focus metrics, animate them
                if (entry.target.classList.contains('about-summary')) {
                    revealObserver.unobserve(entry.target);
                }
            }
        });
    }, revealObserverOptions);
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });



    /* -----------------------------------------
       Contact Form Submission Handling
       ----------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            formFeedback.className = 'form-feedback';
            formFeedback.style.display = 'none';
            
            // Mock API submit call delay
            setTimeout(() => {
                // Success message
                formFeedback.textContent = "Thank you, Nandini! Your message has been sent successfully. I will get back to you shortly.";
                formFeedback.classList.add('success');
                
                // Reset form fields
                contactForm.reset();
                
                // Revert button
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
            }, 1500);
        });
    }

    /* -----------------------------------------
       Timeline Interactive Expander
       ----------------------------------------- */
    const eduCU = document.getElementById('edu-cu');
    const eduSMS = document.getElementById('edu-sms');
    
    function setTimelineActive(activeEl, inactiveEl) {
        activeEl.classList.add('active');
        inactiveEl.classList.remove('active');
    }
    
    if (eduCU && eduSMS) {
        eduCU.addEventListener('click', () => {
            setTimelineActive(eduCU, eduSMS);
        });
        
        eduSMS.addEventListener('click', () => {
            setTimelineActive(eduSMS, eduCU);
        });
    }
});
