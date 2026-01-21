/**
* Main JavaScript for Dika Afladhia N Portfolio
*/

(function() {
  "use strict";

  /**
   * Typed.js Initialization
   */
  const typedElement = document.querySelector('.typed-text');
  if (typedElement) {
    const typedStrings = [
      "Web Applications",
      "User Interfaces",
      "Digital Experiences",
      "Marketing Campaigns",
      "Business Solutions"
    ];
    
    new Typed('.typed-text', {
      strings: typedStrings,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }

  /**
   * AOS Initialization
   */
  function initAOS() {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
      offset: 100
    });
  }

  /**
   * Animate Skill Bars on Scroll
   */
  function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = width + '%';
        }
      });
    }, {
      threshold: 0.5
    });
    
    skillBars.forEach(bar => observer.observe(bar));
  }

  /**
   * Back to Top Button
   */
  const backToTop = document.querySelector('.back-to-top');
  
  function toggleBackToTop() {
    if (window.scrollY > 300) {
      backToTop.classList.add('active');
    } else {
      backToTop.classList.remove('active');
    }
  }
  
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /**
   * Smooth Scrolling for Navigation Links
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    });
  });

  /**
   * Navbar Scroll Effect
   */
  function handleNavbarScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.style.boxShadow = 'var(--shadow-sm)';
    }
  }

  /**
   * Active Navigation Link on Scroll
   */
  function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const headerHeight = document.querySelector('.header').offsetHeight;
      
      if (window.scrollY >= (sectionTop - headerHeight - 100)) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /**
   * Form Submission Handler
   */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // In a real application, you would send this data to a server
      // For now, just show a success message
      alert('Thank you for your message! I will get back to you soon.');
      this.reset();
    });
  }

  /**
   * Initialize everything when DOM is loaded
   */
  document.addEventListener('DOMContentLoaded', function() {
    initAOS();
    animateSkillBars();
    
    // Initial calls
    toggleBackToTop();
    handleNavbarScroll();
    setActiveNavLink();
    
    // Event listeners
    window.addEventListener('scroll', () => {
      toggleBackToTop();
      handleNavbarScroll();
      setActiveNavLink();
    });
  });

  /**
   * Preloader (optional - bisa ditambahkan nanti)
   */
  window.addEventListener('load', function() {
    const preloader = document.querySelector('#preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        setTimeout(() => preloader.remove(), 500);
      }, 500);
    }
  });

})();