/* ==========================================================================
   Dr. Sachin's Dental Clinic - Interactive & Animation Script (Refactored)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize UI features
  initThemeToggle();
  initCustomCursor();
  initHeaderScroll();
  initMobileMenu();
  initReviewsSlider();
  initBookingForm();
  initServiceDrawers();
  
  // Initialize GSAP & ScrollTrigger Animations
  initScrollAnimations();
});

/* ==========================================================================
   1. Custom Cursor
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.custom-cursor-follower');
  
  if (!cursor || !follower) return;
  
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Direct position for the tiny center dot
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });
  
  // Smooth easing for the outer circle follower
  function updateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    
    requestAnimationFrame(updateFollower);
  }
  updateFollower();
  
  // Hover effects on interactive elements
  const hoverables = document.querySelectorAll('a, button, select, input, textarea, .service-card, .dot, .hero-visual-card, .theme-toggle-btn');
  hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      follower.style.transform = 'translate(-50%, -50%) scale(1.6)';
      follower.style.borderColor = 'var(--color-accent)';
      follower.style.backgroundColor = 'rgba(130, 230, 0, 0.08)';
      cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
    });
    
    item.addEventListener('mouseleave', () => {
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'rgba(130, 230, 0, 0.4)';
      follower.style.backgroundColor = 'rgba(130, 230, 0, 0.03)';
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

/* ==========================================================================
   2. Sticky Header & Mobile Nav
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const navLinks = document.querySelectorAll('.mobile-nav-item');
  
  if (!toggleBtn || !mobileNav) return;
  
  function toggleMenu() {
    toggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  }
  
  toggleBtn.addEventListener('click', toggleMenu);
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   3. Reviews Slider
   ========================================================================== */
function initReviewsSlider() {
  const slides = document.querySelectorAll('.review-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.carousel-arrow.prev');
  const nextBtn = document.querySelector('.carousel-arrow.next');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let autoPlayTimer;
  
  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }
  
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }
  
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }
  
  // Set up event listeners
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetAutoplay();
    });
  });
  
  // Autoplay functionality
  function startAutoplay() {
    autoPlayTimer = setInterval(nextSlide, 5000);
  }
  
  function resetAutoplay() {
    clearInterval(autoPlayTimer);
    startAutoplay();
  }
  
  startAutoplay();
}

/* ==========================================================================
   4. Appointment Booking Form
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const successPanel = document.getElementById('booking-success-message');
  const resetBtn = document.getElementById('btn-reset-form');
  
  if (!form || !successPanel) return;
  
  // Set minimum date to today
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const submitBtn = form.querySelector('.btn-submit');
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      
      // Simulate database call / API latency
      setTimeout(() => {
        // Collect form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const service = formData.get('service');
        const date = formatDate(formData.get('date'));
        const time = formData.get('time');
        const phone = formData.get('phone');
        
        // Populate Success Message Card
        document.getElementById('summary-name').innerText = name;
        document.getElementById('summary-service').innerText = service;
        document.getElementById('summary-date').innerText = date;
        document.getElementById('summary-time').innerText = time;
        document.getElementById('summary-phone').innerText = phone;
        
        // Transition panel visibility
        form.style.display = 'none';
        successPanel.style.display = 'block';
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Scroll to card header smoothly
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      }, 1500);
    }
  });
  
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      successPanel.style.display = 'none';
      form.style.display = 'block';
    });
  }
  
  function validateForm() {
    let isValid = true;
    
    const nameInput = document.getElementById('patient-name');
    const phoneInput = document.getElementById('patient-phone');
    const emailInput = document.getElementById('patient-email');
    const serviceInput = document.getElementById('booking-service');
    const dateInput = document.getElementById('booking-date');
    const timeInput = document.getElementById('booking-time');
    
    // Reset errors
    document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('error'));
    
    // Name check
    if (nameInput.value.trim() === '') {
      setError(nameInput);
      isValid = false;
    }
    
    // Phone check
    const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
    if (!phoneRegex.test(phoneInput.value.replace(/\s+/g, ''))) {
      setError(phoneInput);
      isValid = false;
    }
    
    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      setError(emailInput);
      isValid = false;
    }
    
    // Service check
    if (serviceInput.value === '') {
      setError(serviceInput);
      isValid = false;
    }
    
    // Date check
    if (dateInput.value === '') {
      setError(dateInput);
      isValid = false;
    }
    
    // Time check
    if (timeInput.value === '') {
      setError(timeInput);
      isValid = false;
    }
    
    return isValid;
  }
  
  function setError(inputElement) {
    inputElement.parentElement.classList.add('error');
  }
  
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  }
}

/* ==========================================================================
   5. GSAP Scroll Animations
   ========================================================================== */
function initScrollAnimations() {
  // Ensure GSAP is loaded
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  
  gsap.registerPlugin(ScrollTrigger);
  
  // Custom Word Splitting for Premium Text Reveal
  const revealTexts = document.querySelectorAll('.reveal-text');
  revealTexts.forEach(el => {
    const text = el.innerText;
    el.innerHTML = text.split(' ').map(word => {
      if (word.includes('<br>') || word === '') return word;
      return `<span class="word-mask"><span class="word-reveal">${word}</span></span>`;
    }).join(' ');
    
    gsap.from(el.querySelectorAll('.word-reveal'), {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      y: '110%',
      duration: 1.0,
      stagger: 0.08,
      ease: 'power4.out'
    });
  });
  
  // Check if browser does NOT support native CSS View Timeline for fallback animation triggering
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const revealItems = document.querySelectorAll('.reveal-item');
    revealItems.forEach(item => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out'
      });
    });
    
    // Scale animations for cards
    const cards = document.querySelectorAll('.service-card, .booking-card, .map-container, .about-image-wrapper');
    cards.forEach(card => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        scale: 0.94,
        duration: 1.0,
        ease: 'power2.out'
      });
    });
  }
}

/* ==========================================================================
   6. Service Card Accordion Drawers
   ========================================================================== */
function initServiceDrawers() {
  const cards = document.querySelectorAll('.service-card');
  
  cards.forEach(card => {
    const toggleBtn = card.querySelector('.btn-drawer-toggle');
    if (!toggleBtn) return;
    
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = card.classList.contains('drawer-active');
      
      if (!isActive) {
        card.classList.add('drawer-active');
        toggleBtn.querySelector('span').innerText = '▲';
      } else {
        card.classList.remove('drawer-active');
        toggleBtn.querySelector('span').innerText = '▼';
      }
    });
  });
}

/* ==========================================================================
   7. Theme Switcher (Light / Dark Mode)
   ========================================================================== */
function initThemeToggle() {
  const desktopToggle = document.getElementById('theme-toggle');
  const mobileToggle = document.getElementById('mobile-theme-toggle');
  
  if (!desktopToggle && !mobileToggle) return;
  
  // Check user's preferred theme in localStorage
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  // Apply initial theme
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }
  
  function toggleTheme() {
    const isLightMode = document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  }
  
  if (desktopToggle) desktopToggle.addEventListener('click', toggleTheme);
  if (mobileToggle) mobileToggle.addEventListener('click', toggleTheme);
}
