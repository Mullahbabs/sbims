/**
 * SBIMS - Smart Bio-Data Identity Management System
 * Premium Fundraising Proposal Website
 * The Polite Supporters × BellaTECH LTD
 *
 * Vanilla JavaScript - No frameworks, no dependencies
 */

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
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

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element, offset = 0) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <=
      (window.innerHeight || document.documentElement.clientHeight) - offset &&
    rect.bottom >= 0
  );
}

// ============================================
// LOADING SCREEN
// ============================================

function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");

  if (!loadingScreen) return;

  // Hide loading screen after page loads
  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingScreen.classList.add("hidden");
      // Remove from DOM after transition
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 500);
    }, 1000);
  });

  // Fallback: hide after 3 seconds if load event doesn't fire
  setTimeout(() => {
    if (!loadingScreen.classList.contains("hidden")) {
      loadingScreen.classList.add("hidden");
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 500);
    }
  }, 3000);
}

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
  const navbar = document.getElementById("navbar");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navbar) return;

  // Scroll effect for navbar
  let lastScroll = 0;
  const handleScroll = throttle(() => {
    const currentScroll = window.pageYOffset;

    // Add shadow on scroll
    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  }, 100);

  window.addEventListener("scroll", handleScroll);

  // Mobile menu toggle
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");

      const expanded = mobileMenuToggle.classList.contains("active");
      mobileMenuToggle.setAttribute("aria-expanded", expanded);
    });
  }

  // Close mobile menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        mobileMenuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (navMenu && navMenu.classList.contains("active")) {
      if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#") return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
        const targetPosition =
          target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function initScrollToTop() {
  const scrollToTopBtn = document.getElementById("scrollToTop");

  if (!scrollToTopBtn) return;

  const handleScroll = throttle(() => {
    if (window.pageYOffset > 500) {
      scrollToTopBtn.classList.add("visible");
    } else {
      scrollToTopBtn.classList.remove("visible");
    }
  }, 200);

  window.addEventListener("scroll", handleScroll);

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ============================================
// ANIMATED COUNTERS
// ============================================

function initCounters() {
  const counters = document.querySelectorAll(".counter");
  let animated = new Set();

  function animateCounter(counter) {
    const target = parseFloat(counter.getAttribute("data-target"));
    const isFloat = target % 1 !== 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const startValue = 0;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = startValue + (target - startValue) * easedProgress;

      counter.textContent = isFloat
        ? currentValue.toFixed(1)
        : Math.floor(currentValue);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = isFloat ? target.toFixed(1) : Math.floor(target);
      }
    }

    requestAnimationFrame(update);
  }

  function checkCounters() {
    counters.forEach((counter) => {
      if (!animated.has(counter) && isInViewport(counter, 100)) {
        animated.add(counter);
        animateCounter(counter);
      }
    });
  }

  // Check counters on scroll
  window.addEventListener("scroll", throttle(checkCounters, 200));

  // Initial check
  setTimeout(checkCounters, 500);
}

// ============================================
// ANIMATED NUMBER COUNTERS IN IMPACT SECTION
// ============================================

function initImpactCounters() {
  const impactCounters = document.querySelectorAll(
    ".counter-card .counter-value span:first-child",
  );
  let animated = new Set();

  function animateImpactCounter(element) {
    const text = element.textContent;
    const target = parseInt(text.replace(/,/g, ""));

    if (isNaN(target)) return;

    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(target * easedProgress);

      element.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  function checkImpactCounters() {
    impactCounters.forEach((counter) => {
      if (
        !animated.has(counter) &&
        isInViewport(counter.closest(".counter-card"), 100)
      ) {
        animated.add(counter);
        animateImpactCounter(counter);
      }
    });
  }

  window.addEventListener("scroll", throttle(checkImpactCounters, 200));
  setTimeout(checkImpactCounters, 500);
}

// ============================================
// SCROLL-TRIGGERED ANIMATIONS (AOS)
// ============================================

function initScrollAnimations() {
  const animatedElements = document.querySelectorAll("[data-aos]");

  function checkAnimations() {
    animatedElements.forEach((element) => {
      if (
        !element.classList.contains("aos-animate") &&
        isInViewport(element, 50)
      ) {
        const delay = element.getAttribute("data-aos-delay");

        if (delay) {
          setTimeout(() => {
            element.classList.add("aos-animate");
          }, parseInt(delay));
        } else {
          element.classList.add("aos-animate");
        }
      }
    });
  }

  // Check on scroll
  window.addEventListener("scroll", throttle(checkAnimations, 100));

  // Initial check
  setTimeout(checkAnimations, 300);

  // Re-check on window resize
  window.addEventListener("resize", debounce(checkAnimations, 250));
}

// ============================================
// FAQ ACCORDION
// ============================================

function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all items
      faqItems.forEach((faq) => {
        faq.classList.remove("active");
        faq
          .querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
      });

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// ============================================
// FUNDING ALLOCATION CHART (Canvas)
// ============================================

function initAllocationChart() {
  const canvas = document.getElementById("allocationCanvas");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const data = [
    { label: "Software Architecture", value: 25, color: "#0F5132" },
    { label: "Infrastructure", value: 20, color: "#1e40af" },
    { label: "Security Systems", value: 20, color: "#7c3aed" },
    { label: "Development Tools", value: 15, color: "#d97706" },
    { label: "Biometric Research", value: 12, color: "#dc2626" },
    { label: "Testing & Pilot", value: 8, color: "#4f46e5" },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 80;
  const innerRadius = 45;

  let currentAngle = -Math.PI / 2;
  let animationProgress = 0;
  const animationDuration = 1500;
  let animationStartTime = null;

  function drawChart(progress) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw outer ring
    let startAngle = -Math.PI / 2;

    data.forEach((item) => {
      const sliceAngle = (item.value / total) * Math.PI * 2 * progress;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
      ctx.arc(
        centerX,
        centerY,
        innerRadius,
        startAngle + sliceAngle,
        startAngle,
        true,
      );
      ctx.closePath();

      ctx.fillStyle = item.color;
      ctx.fill();

      // Add subtle border
      ctx.strokeStyle = "white";
      ctx.lineWidth = 2;
      ctx.stroke();

      startAngle += sliceAngle;
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius - 2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Draw center text
    ctx.fillStyle = "#0F5132";
    ctx.font = "bold 20px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("100%", centerX, centerY);
  }

  function animate(timestamp) {
    if (!animationStartTime) animationStartTime = timestamp;

    const elapsed = timestamp - animationStartTime;
    animationProgress = Math.min(elapsed / animationDuration, 1);

    // Easing function
    const easedProgress = 1 - Math.pow(1 - animationProgress, 3);

    drawChart(easedProgress);

    if (animationProgress < 1) {
      requestAnimationFrame(animate);
    }
  }

  // Start animation when chart is in viewport
  function checkChart() {
    if (isInViewport(canvas, 100)) {
      requestAnimationFrame(animate);
      window.removeEventListener("scroll", checkChartScroll);
    }
  }

  const checkChartScroll = throttle(checkChart, 200);
  window.addEventListener("scroll", checkChartScroll);

  // Initial check
  setTimeout(checkChart, 500);
}

// ============================================
// HERO PARTICLES
// ============================================

function initHeroParticles() {
  const particlesContainer = document.getElementById("heroParticles");

  if (!particlesContainer) return;

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Random properties
    const size = Math.random() * 4 + 1;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 6;
    const duration = Math.random() * 4 + 4;
    const opacity = Math.random() * 0.3 + 0.1;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.opacity = opacity;

    particlesContainer.appendChild(particle);
  }
}

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================

function initParallax() {
  const heroBackground = document.querySelector(".hero-background");

  if (!heroBackground) return;

  window.addEventListener(
    "scroll",
    throttle(() => {
      const scrollPosition = window.pageYOffset;
      const parallaxValue = scrollPosition * 0.5;
      heroBackground.style.transform = `translateY(${parallaxValue}px)`;
    }, 16),
  ); // ~60fps
}

// ============================================
// ACTIVE NAVIGATION LINK HIGHLIGHT
// ============================================

function initActiveNavHighlight() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function highlightNavLink() {
    const scrollPosition = window.pageYOffset + 100;

    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-nav");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active-nav");
        link.style.color = "#0F5132";
        link.style.fontWeight = "600";
      } else {
        link.style.color = "";
        link.style.fontWeight = "";
      }
    });
  }

  window.addEventListener("scroll", throttle(highlightNavLink, 100));
}

// ============================================
// KEYBOARD NAVIGATION SUPPORT
// ============================================

function initKeyboardNavigation() {
  document.addEventListener("keydown", (e) => {
    // Escape to close mobile menu
    if (e.key === "Escape") {
      const navMenu = document.getElementById("navMenu");
      const mobileMenuToggle = document.getElementById("mobileMenuToggle");

      if (navMenu && navMenu.classList.contains("active")) {
        mobileMenuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.focus();
      }
    }
  });
}

// ============================================
// PERFORMANCE OBSERVER
// ============================================

function initPerformanceObserver() {
  // Lazy load heavy animations
  if ("IntersectionObserver" in window) {
    const observerOptions = {
      root: null,
      rootMargin: "50px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.willChange = "transform, opacity";
        } else {
          entry.target.style.willChange = "auto";
        }
      });
    }, observerOptions);

    // Observe animated elements
    document
      .querySelectorAll(
        "[data-aos], .feature-card, .solution-card, .problem-card",
      )
      .forEach((el) => {
        observer.observe(el);
      });
  }
}

// ============================================
// INITIALIZATION
// ============================================

function init() {
  // Core functionality
  initLoadingScreen();
  initNavigation();
  initSmoothScroll();
  initScrollToTop();

  // Animations
  initCounters();
  initImpactCounters();
  initScrollAnimations();
  initHeroParticles();
  initParallax();
  initAllocationChart();

  // Interactive elements
  initFAQAccordion();
  initActiveNavHighlight();
  initKeyboardNavigation();

  // Performance
  initPerformanceObserver();

  // Log initialization
  console.log("SBIMS | Smart Bio-Data Identity Management System");
  console.log("The Polite Supporters × BellaTECH LTD");
  console.log("Reconnect. Restore. Reunite.");
}

// Run initialization when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// ============================================
// SERVICE WORKER REGISTRATION (Optional)
// ============================================

// Uncomment for offline support
// if ('serviceWorker' in navigator) {
//     window.addEventListener('load', () => {
//         navigator.serviceWorker.register('/sw.js').then(registration => {
//             console.log('ServiceWorker registered: ', registration.scope);
//         }).catch(error => {
//             console.log('ServiceWorker registration failed: ', error);
//         });
//     });
// }

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener("error", (event) => {
  console.error("SBIMS Error:", event.error);
  // Graceful degradation - continue running other features
});

// Handle unhandled promise rejections
window.addEventListener("unhandledrejection", (event) => {
  console.error("SBIMS Promise Error:", event.reason);
  event.preventDefault();
});
