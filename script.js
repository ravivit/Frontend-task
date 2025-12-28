// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.header__menu-btn');
    const navList = document.querySelector('.nav__list');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            navList.classList.toggle('active');
            const expanded = navList.classList.contains('active');
            this.setAttribute('aria-expanded', expanded);
            this.innerHTML = expanded ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
        });
    }
    
  
    const logosTrack = document.querySelector('.logos__track');
    if (logosTrack) {
      
        const logos = logosTrack.innerHTML;
        logosTrack.innerHTML += logos;
        
        // Pause animation on hover/focus
        logosTrack.addEventListener('mouseenter', () => {
            logosTrack.style.animationPlayState = 'paused';
        });
        
        logosTrack.addEventListener('mouseleave', () => {
            logosTrack.style.animationPlayState = 'running';
        });
        
        // Keyboard support
        logosTrack.addEventListener('focusin', () => {
            logosTrack.style.animationPlayState = 'paused';
        });
        
        logosTrack.addEventListener('focusout', () => {
            logosTrack.style.animationPlayState = 'running';
        });
    }
    
    // Form Submission
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation
            const parentName = document.getElementById('parent-name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const grade = document.getElementById('grade').value;
            
            if (!parentName || !phone || !grade) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('.form__submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert('Thank you! Your enquiry has been submitted successfully. We will contact you shortly.');
                enquiryForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Hero Slider (Dual-axis)
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero__slide');
    const totalSlides = slides.length;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
            slide.setAttribute('aria-hidden', i !== index);
        });
    }
    
    // Auto-play slider
    let slideInterval;
    
    function startSlider() {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }, 5000);
    }
    
    function stopSlider() {
        clearInterval(slideInterval);
    }
    
    // Pause on hover
    const heroSection = document.querySelector('.hero');
    if (heroSection && slides.length > 0) {
        heroSection.addEventListener('mouseenter', stopSlider);
        heroSection.addEventListener('mouseleave', startSlider);
        heroSection.addEventListener('focusin', stopSlider);
        heroSection.addEventListener('focusout', startSlider);
        
        // Start slider
        startSlider();
    }
    
    // Accessibility: Skip link focus management
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.setAttribute('tabindex', '-1');
                target.focus();
                setTimeout(() => target.removeAttribute('tabindex'), 1000);
            }
        });
    }
    
    // Keyboard navigation for sliders
    document.addEventListener('keydown', function(e) {
        // Hero slider navigation
        if (e.key === 'ArrowLeft') {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        } else if (e.key === 'ArrowRight') {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }
    });
    
    // Reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // Disable all animations
        const animatedElements = document.querySelectorAll('[class*="animation"], [class*="animate"]');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
        });
        
        if (logosTrack) {
            logosTrack.style.animation = 'none';
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, href);
            }
        });
    });
});