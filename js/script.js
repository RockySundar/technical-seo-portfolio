/**
 * RathaKrishnan G. — Personal SEO Portfolio
 * Vanilla JavaScript (No external libraries or dependencies)
 *
 * Features:
 * 1. Accessible Mobile Navigation (Drawer, Hamburger Toggle, Backdrop, Escape key, Resize handler)
 * 2. Active Scroll Spy (IntersectionObserver for section highlighting)
 * 3. Accessible Anchor Focus Management
 * 4. Dynamic Footer Copyright Year
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ========================================================================
  // 1. DOM Elements
  // ========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const currentYearSpan = document.getElementById('currentYear');

  // ========================================================================
  // 2. Dynamic Copyright Year
  // ========================================================================
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ========================================================================
  // 3. Mobile Navigation Drawer Controller
  // ========================================================================
  const isNavOpen = () => menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';

  const openNavigation = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.classList.add('is-active');
    primaryNav.classList.add('is-open');
    if (navBackdrop) navBackdrop.classList.add('is-active');
    document.body.classList.add('menu-open');

    // Focus the first link inside the navigation drawer for keyboard accessibility
    const firstNavLink = primaryNav.querySelector('a');
    if (firstNavLink) {
      firstNavLink.focus();
    }
  };

  const closeNavigation = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.classList.remove('is-active');
    primaryNav.classList.remove('is-open');
    if (navBackdrop) navBackdrop.classList.remove('is-active');
    document.body.classList.remove('menu-open');
  };

  const toggleNavigation = () => {
    if (isNavOpen()) {
      closeNavigation();
    } else {
      openNavigation();
    }
  };

  // Toggle button click listener
  if (menuToggle) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNavigation();
    });
  }

  // Backdrop click listener to close menu
  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => {
      if (isNavOpen()) {
        closeNavigation();
        if (menuToggle) menuToggle.focus();
      }
    });
  }

  // Close menu when clicking on any navigation link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (isNavOpen()) {
        closeNavigation();
      }
    });
  });

  // Mobile CTA button click closes drawer
  const mobileCta = primaryNav ? primaryNav.querySelector('.mobile-nav-cta a') : null;
  if (mobileCta) {
    mobileCta.addEventListener('click', () => {
      if (isNavOpen()) {
        closeNavigation();
      }
    });
  }

  // Keyboard accessibility: Close mobile drawer on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isNavOpen()) {
      closeNavigation();
      if (menuToggle) {
        menuToggle.focus();
      }
    }
  });

  // Window resize safeguard: automatically reset drawer if resized past mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && isNavOpen()) {
      closeNavigation();
    }
  });

  // ========================================================================
  // 4. Scroll Spy (Intersection Observer)
  // ========================================================================
  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      // Target elements around the upper-middle of viewport
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const linkHref = link.getAttribute('href');
            if (linkHref === `#${currentId}`) {
              link.classList.add('active');
              link.setAttribute('aria-current', 'true');
            } else {
              link.classList.remove('active');
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // ========================================================================
  // 5. Accessible Anchor Navigation & Focus Management
  // ========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Move focus to target for screen readers & keyboard accessibility
        if (!targetElement.hasAttribute('tabindex')) {
          targetElement.setAttribute('tabindex', '-1');
        }
        targetElement.focus({ preventScroll: true });
      }
    });
  });
});
