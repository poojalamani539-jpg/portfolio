/**
 * ==============================================================================
 * POOJA LAMANI - ASPIRING SOFTWARE DEVELOPER PORTFOLIO
 * Vanilla JavaScript (ES6+) Interactions & Animation Engine
 * No frameworks or external libraries required.
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ============================================================================
  // 1. TYPING TEXT ANIMATION ENGINE
  // ============================================================================
  const typingElement = document.getElementById('typingText');
  const roles = [
    'Student',
    'Frontend Developer',
    'Tech Enthusiast',
    'Problem Solver'
  ];
  
  let currentRoleIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeRoles() {
    if (!typingElement) return;

    const currentRole = roles[currentRoleIndex];

    if (isDeleting) {
      // Removing characters
      typingElement.textContent = currentRole.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      typingSpeed = 50; // faster when erasing
    } else {
      // Adding characters
      typingElement.textContent = currentRole.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      typingSpeed = 110; // natural typing speed
    }

    // Finished typing full word
    if (!isDeleting && currentCharIndex === currentRole.length) {
      typingSpeed = 1800; // pause at complete word
      isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
      // Finished erasing word
      isDeleting = false;
      currentRoleIndex = (currentRoleIndex + 1) % roles.length;
      typingSpeed = 400; // pause before next word
    }

    setTimeout(typeRoles, typingSpeed);
  }

  // Start typing engine
  setTimeout(typeRoles, 600);

  // ============================================================================
  // 2. STICKY NAVBAR & SCROLL PROGRESS / SHADOW
  // ============================================================================
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const scrollProgressIndicator = document.getElementById('scrollProgressIndicator');
  const ringCircumference = 2 * Math.PI * 20; // radius = 20 => ~125.66

  if (scrollProgressIndicator) {
    scrollProgressIndicator.style.strokeDasharray = `${ringCircumference}`;
    scrollProgressIndicator.style.strokeDashoffset = `${ringCircumference}`;
  }

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Sticky Header Glass Effect
    if (header) {
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to Top Button Visibility & Ring Progress
    if (backToTopBtn && scrollProgressIndicator) {
      if (scrollY > 300) {
        backToTopBtn.classList.add('visible');
        
        // Calculate scroll progress percentage (0 to 1)
        const progress = Math.min(Math.max(scrollY / documentHeight, 0), 1);
        const dashoffset = ringCircumference - (progress * ringCircumference);
        scrollProgressIndicator.style.strokeDashoffset = `${dashoffset}`;
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // initial check

  // Back to top click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ============================================================================
  // 3. MOBILE HAMBURGER MENU & ACCESSIBILITY
  // ============================================================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu() {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    hamburgerBtn.setAttribute('aria-expanded', String(!isExpanded));
    hamburgerBtn.classList.toggle('is-active');
    navMenu.classList.toggle('open');
  }

  function closeMobileMenu() {
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.classList.remove('is-active');
      navMenu.classList.remove('open');
    }
  }

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    // Close when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close when clicking outside of navbar
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // ============================================================================
  // 4. ACTIVE NAVIGATION SCROLLSPY
  // ============================================================================
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollPosition = (window.scrollY || window.pageYOffset) + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // ============================================================================
  // 5. INTERACTIVE CURSOR SPOTLIGHT & CARD MOUSE TRACKING
  // ============================================================================
  const cursorSpotlight = document.getElementById('cursorSpotlight');
  let mouseX = 0;
  let mouseY = 0;
  let spotlightX = 0;
  let spotlightY = 0;

  // Track global mouse position for ambient spotlight
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorSpotlight) {
      cursorSpotlight.style.left = `${mouseX}px`;
      cursorSpotlight.style.top = `${mouseY}px`;
    }
  }, { passive: true });

  // Glass card interactive border glow tracking
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--card-mouse-x', `${x}px`);
      card.style.setProperty('--card-mouse-y', `${y}px`);
    }, { passive: true });
  });

  // ============================================================================
  // 6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // ============================================================================
  const revealElements = document.querySelectorAll('.reveal-fade-up');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          // If entry is in skills section, also animate progress bars
          if (entry.target.classList.contains('skill-card')) {
            const progressFill = entry.target.querySelector('.progress-fill');
            if (progressFill) {
              progressFill.classList.add('animated');
            }
          }

          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
    document.querySelectorAll('.progress-fill').forEach(bar => bar.classList.add('animated'));
  }

  // ============================================================================
  // 7. SKILLS CATEGORY FILTERING
  // ============================================================================
  const filterPills = document.querySelectorAll('.filter-pill');
  const skillCards = document.querySelectorAll('.skill-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Update active pill state
      filterPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      const filterValue = pill.getAttribute('data-filter');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            const progressFill = card.querySelector('.progress-fill');
            if (progressFill) progressFill.classList.add('animated');
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ============================================================================
  // 8. TOAST NOTIFICATION UTILITY
  // ============================================================================
  const toast = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');
  const toastIcon = document.getElementById('toastIcon');
  const toastCloseBtn = document.getElementById('toastCloseBtn');
  let toastTimeout = null;

  function showToast(title, message, icon = 'ℹ️', duration = 4500) {
    if (!toast) return;

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    if (toastTitle) toastTitle.textContent = title;
    if (toastMessage) toastMessage.textContent = message;
    if (toastIcon) toastIcon.textContent = icon;

    toast.classList.add('show');

    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  if (toastCloseBtn) {
    toastCloseBtn.addEventListener('click', () => {
      if (toast) toast.classList.remove('show');
    });
  }

  // ============================================================================
  // 9. COPY EMAIL TO CLIPBOARD
  // ============================================================================
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const contactEmailLink = document.getElementById('contactEmailLink');

  if (copyEmailBtn && contactEmailLink) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailText = contactEmailLink.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailText);
        } else {
          // Fallback method
          const tempInput = document.createElement('input');
          tempInput.value = emailText;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast('Email Copied!', `${emailText} has been copied to your clipboard.`, '📋', 3500);
      } catch (err) {
        showToast('Email Address', emailText, '✉️', 4000);
      }
    });
  }

  // ============================================================================
  // 10. PROJECT SAMPLE NOTICES & MODAL PREVIEW
  // ============================================================================
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalSecondaryBtn = document.getElementById('modalSecondaryBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalBody = document.getElementById('modalBody');

  const projectDetails = {
    portfolio: {
      title: 'Personal Portfolio Website',
      badge: 'Frontend Showcase',
      html: `
        <p>A bespoke personal portfolio created with clean semantic HTML5, modern CSS3 animations, and modular Vanilla JavaScript.</p>
        <ul class="modal-feature-list">
          <li><strong>Architecture:</strong> Zero external frameworks (no Bootstrap/Tailwind) for optimal 60fps performance.</li>
          <li><strong>Theme:</strong> Dark mode (#080808) with electric purple &amp; cyan glowing highlights and glassmorphic cards.</li>
          <li><strong>Features:</strong> Typewriter effect, mouse-tracking spotlight, dynamic contact validation, and responsive mobile drawer.</li>
        </ul>
        <p style="font-size:0.84rem; color:var(--text-muted); margin-top:12px;">You are currently browsing the live implementation of this project!</p>
      `
    },
    student: {
      title: 'Student Management System',
      badge: 'Interactive Web Application',
      html: `
        <p>A web portal application designed to streamline student registration, grade tracking, and attendance records.</p>
        <ul class="modal-feature-list">
          <li><strong>Record Management:</strong> Add, update, search, and filter student records in real time.</li>
          <li><strong>Attendance Tracker:</strong> Calculates attendance rates with warning badges for low attendance.</li>
          <li><strong>Persistence:</strong> Utilizes browser LocalStorage with modular JS architecture for seamless state retention.</li>
        </ul>
        <div style="padding:10px 14px; background:rgba(168,85,247,0.1); border-radius:8px; border:1px solid rgba(168,85,247,0.3); font-size:0.84rem; margin-top:14px;">
          💡 <em>Sample Project Prototype: Ready for backend REST API or Firebase integration when ready to deploy.</em>
        </div>
      `
    },
    weather: {
      title: 'Weather Forecast Application',
      badge: 'API & Asynchronous Data',
      html: `
        <p>An intuitive weather dashboard that provides real-time meteorological conditions and multi-day forecasts for any city worldwide.</p>
        <ul class="modal-feature-list">
          <li><strong>API Integration:</strong> Asynchronously requests weather conditions using modern JavaScript <code>fetch()</code> API.</li>
          <li><strong>Key Metrics:</strong> Displays temperature, humidity, UV index, wind speed, and precipitation chance.</li>
          <li><strong>Dynamic Visuals:</strong> Dynamic theme adjustments reflecting sunrise, sunset, and severe weather indicators.</li>
        </ul>
        <div style="padding:10px 14px; background:rgba(56,189,248,0.1); border-radius:8px; border:1px solid rgba(56,189,248,0.3); font-size:0.84rem; margin-top:14px;">
          💡 <em>Sample Project Prototype: Connect your OpenWeatherMap or WeatherAPI secret key to fetch live satellite data.</em>
        </div>
      `
    }
  };

  function openProjectModal(projectId) {
    if (!projectModal) return;
    const project = projectDetails[projectId];
    if (!project) return;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalBadge) modalBadge.textContent = project.badge;
    if (modalBody) modalBody.innerHTML = project.html;

    projectModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scrolling behind modal
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalSecondaryBtn) modalSecondaryBtn.addEventListener('click', closeProjectModal);

  // Close modal when clicking backdrop
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // Quick View Buttons on project thumbnails
  const thumbPreviewBtns = document.querySelectorAll('.btn-thumb-preview');
  thumbPreviewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectKey = btn.getAttribute('data-project');
      openProjectModal(projectKey);
    });
  });

  // Demo Modal Buttons for Projects 2 and 3
  const demoModalBtns = document.querySelectorAll('.demo-modal-btn');
  demoModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectKey = btn.getAttribute('data-project');
      openProjectModal(projectKey);
    });
  });

  // Sample GitHub Repo Buttons
  const githubSampleBtns = document.querySelectorAll('.github-sample-btn');
  githubSampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const repoName = btn.getAttribute('data-repo');
      showToast(
        'Project Repository',
        `Sample prototype: Replace this button's link with your actual GitHub repository URL in index.html!`,
        '🐙',
        5000
      );
    });
  });

  // ============================================================================
  // 11. CONTACT FORM CLIENT-SIDE VALIDATION & DELIVERY NOTICE
  // ============================================================================
  const contactForm = document.getElementById('contactForm');
  const inputName = document.getElementById('contactName');
  const inputEmail = document.getElementById('contactEmail');
  const inputSubject = document.getElementById('contactSubject');
  const inputMessage = document.getElementById('contactMessage');
  const charCount = document.getElementById('charCount');
  const submitBtn = document.getElementById('submitBtn');
  const formStatusBanner = document.getElementById('formStatusBanner');

  // Groups
  const groupName = document.getElementById('groupName');
  const groupEmail = document.getElementById('groupEmail');
  const groupSubject = document.getElementById('groupSubject');
  const groupMessage = document.getElementById('groupMessage');

  // Real-time character counter for message
  if (inputMessage && charCount) {
    inputMessage.addEventListener('input', () => {
      const count = inputMessage.value.length;
      charCount.textContent = `${count} / 1000`;
      if (count > 1000) {
        charCount.style.color = 'var(--accent-red)';
      } else {
        charCount.style.color = 'var(--text-muted)';
      }
    });
  }

  // Validation functions
  function validateName(value) {
    return value.trim().length >= 2;
  }

  function validateEmail(value) {
    // RFC 5322 compliant regex for general email validation
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    return emailRegex.test(value.trim());
  }

  function validateSubject(value) {
    return value.trim().length >= 3;
  }

  function validateMessage(value) {
    return value.trim().length >= 10 && value.trim().length <= 1000;
  }

  // Helper to set field state
  function setFieldState(group, isValid) {
    if (!group) return;
    if (isValid) {
      group.classList.remove('has-error');
      group.classList.add('is-valid');
    } else {
      group.classList.remove('is-valid');
      group.classList.add('has-error');
    }
  }

  // Attach live input listeners for real-time validation feedback
  if (inputName) {
    inputName.addEventListener('blur', () => {
      setFieldState(groupName, validateName(inputName.value));
    });
    inputName.addEventListener('input', () => {
      if (groupName.classList.contains('has-error')) {
        setFieldState(groupName, validateName(inputName.value));
      }
    });
  }

  if (inputEmail) {
    inputEmail.addEventListener('blur', () => {
      setFieldState(groupEmail, validateEmail(inputEmail.value));
    });
    inputEmail.addEventListener('input', () => {
      if (groupEmail.classList.contains('has-error')) {
        setFieldState(groupEmail, validateEmail(inputEmail.value));
      }
    });
  }

  if (inputSubject) {
    inputSubject.addEventListener('blur', () => {
      setFieldState(groupSubject, validateSubject(inputSubject.value));
    });
    inputSubject.addEventListener('input', () => {
      if (groupSubject.classList.contains('has-error')) {
        setFieldState(groupSubject, validateSubject(inputSubject.value));
      }
    });
  }

  if (inputMessage) {
    inputMessage.addEventListener('blur', () => {
      setFieldState(groupMessage, validateMessage(inputMessage.value));
    });
    inputMessage.addEventListener('input', () => {
      if (groupMessage.classList.contains('has-error')) {
        setFieldState(groupMessage, validateMessage(inputMessage.value));
      }
    });
  }

  // Form Submission Handler
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check validity of all fields
      const isNameValid = validateName(inputName.value);
      const isEmailValid = validateEmail(inputEmail.value);
      const isSubjectValid = validateSubject(inputSubject.value);
      const isMessageValid = validateMessage(inputMessage.value);

      setFieldState(groupName, isNameValid);
      setFieldState(groupEmail, isEmailValid);
      setFieldState(groupSubject, isSubjectValid);
      setFieldState(groupMessage, isMessageValid);

      if (!isNameValid) {
        inputName.focus();
        return;
      }
      if (!isEmailValid) {
        inputEmail.focus();
        return;
      }
      if (!isSubjectValid) {
        inputSubject.focus();
        return;
      }
      if (!isMessageValid) {
        inputMessage.focus();
        return;
      }

      // Enter loading state
      if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
      }

      if (formStatusBanner) {
        formStatusBanner.className = 'form-status-banner';
        formStatusBanner.style.display = 'none';
      }

      /**
       * BACKEND EMAIL INTEGRATION NOTE:
       * To wire this up to receive real emails:
       * 1. Register a free account at https://formspree.io or https://www.emailjs.com
       * 2. Replace this simulation with a fetch() call to your Formspree endpoint:
       * 
       * fetch("https://formspree.io/f/YOUR_FORM_ID", {
       *   method: "POST",
       *   headers: { "Content-Type": "application/json" },
       *   body: JSON.stringify({
       *     name: inputName.value,
       *     email: inputEmail.value,
       *     subject: inputSubject.value,
       *     message: inputMessage.value
       *   })
       * });
       */
      setTimeout(() => {
        // Simulated successful submission
        if (submitBtn) {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }

        if (formStatusBanner) {
          formStatusBanner.className = 'form-status-banner success';
          formStatusBanner.innerHTML = `
            <strong>Message Received!</strong> Thank you, <em>${inputName.value.trim()}</em>. 
            <br><span style="font-size:0.8rem; color:var(--text-secondary);">(Note: Configure Formspree/EmailJS in script.js to route to your inbox).</span>
          `;
          formStatusBanner.style.display = 'block';
        }

        showToast(
          'Message Sent (Simulation)',
          `Thank you, ${inputName.value.trim()}! I will respond as soon as possible.`,
          '🚀',
          5000
        );

        // Reset form inputs & valid classes
        contactForm.reset();
        [groupName, groupEmail, groupSubject, groupMessage].forEach(g => {
          if (g) {
            g.classList.remove('is-valid');
            g.classList.remove('has-error');
          }
        });
        if (charCount) charCount.textContent = '0 / 1000';

      }, 1200);
    });
  }

  // ============================================================================
  // 12. DYNAMIC YEAR IN FOOTER
  // ============================================================================
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ============================================================================
  // 13. EDITABLE PLACEHOLDERS INLINE HELPER
  // ============================================================================
  // Allows user to click and update editable fields in browser session
  const editableFields = document.querySelectorAll('.editable-name, .editable-field');
  editableFields.forEach(field => {
    field.setAttribute('title', 'Double-click to edit text directly');
    field.addEventListener('dblclick', () => {
      const currentText = field.textContent.trim();
      const newText = prompt('Update this field:', currentText);
      if (newText !== null && newText.trim() !== '') {
        field.textContent = newText.trim();
        showToast('Field Updated', `Updated to: "${newText.trim()}"`, '✏️', 2500);
      }
    });
  });

  // Log ready message
  console.log(
    '%c Pooja Lamani - Portfolio Loaded %c Vanilla JS Engine Ready ',
    'background: #7c3aed; color: #fff; font-weight: bold; padding: 4px 8px; border-radius: 4px;',
    'background: #0ea5e9; color: #fff; font-weight: bold; padding: 4px 8px; border-radius: 4px;'
  );
});
