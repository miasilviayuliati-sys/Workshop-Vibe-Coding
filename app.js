document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Navigation Menu ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu?.querySelectorAll('a');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.remove('hidden');
        // Simple animation trigger delay
        setTimeout(() => {
          mobileMenu.classList.remove('opacity-0', '-translate-y-4');
        }, 10);
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.classList.add('opacity-0', '-translate-y-4');
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300); // match transiton duration
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu when clicking links
    mobileMenuLinks?.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('opacity-0', '-translate-y-4');
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Hero Section Role Switcher ---
  const roles = ["Software Developer", "Tech Educator", "Content Creator"];
  const roleEl = document.getElementById('hero-role');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeRole() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      typingSpeed = 50;
    } else {
      charIndex++;
      typingSpeed = 100;
    }

    if (roleEl) {
      roleEl.textContent = currentRole.substring(0, charIndex);
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeRole, typingSpeed);
  }

  if (roleEl) {
    typeRole();
  }

  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal-element');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, no need to observe again
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Scroll Spy for Active Navigation Link ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('header nav a');
  const desktopNav = document.getElementById('desktop-nav');

  // Change navbar background style on scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('py-3', 'glass-nav');
      header?.classList.remove('py-5', 'bg-transparent');
    } else {
      header?.classList.add('py-5', 'bg-transparent');
      header?.classList.remove('py-3', 'glass-nav');
    }
  });

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('text-brand-cyan', 'font-semibold');
            link.classList.remove('text-gray-400');
          } else {
            link.classList.remove('text-brand-cyan', 'font-semibold');
            link.classList.add('text-gray-400');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px'
  });

  sections.forEach(section => scrollSpyObserver.observe(section));

  // --- Contact Form Submission & Feedback ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = contactForm?.querySelector('button[type="submit"]');

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Basic HTML5 validation pass
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      // Start loading animation state
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="inline-flex items-center gap-2">
          <svg class="animate-spin h-5 w-5 text-dark-bg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Sending...
        </span>
      `;

      // Simulate network request
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Show Success status
        formStatus.className = "mt-4 p-4 rounded-xl glass-panel border border-brand-emerald/30 text-brand-emerald bg-brand-emerald/5 flex items-center gap-3 animate-fade-in";
        formStatus.innerHTML = `
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
        `;
        
        contactForm.reset();
      } catch (error) {
        // Show Error status
        formStatus.className = "mt-4 p-4 rounded-xl glass-panel border border-red-500/30 text-red-400 bg-red-500/5 flex items-center gap-3 animate-fade-in";
        formStatus.innerHTML = `
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>Something went wrong. Please try again or reach out directly via email.</span>
        `;
      } finally {
        // Restore button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        
        // Auto fade status message after 5 seconds
        setTimeout(() => {
          formStatus.classList.add('opacity-0');
          setTimeout(() => {
            formStatus.innerHTML = "";
            formStatus.className = "hidden";
          }, 300);
        }, 5000);
      }
    });
  }
});
