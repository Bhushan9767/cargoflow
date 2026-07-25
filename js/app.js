document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFAQ();
  initTestimonials();
  initPricingToggle();
  initContactForm();
  initShipmentTrackingMock();
});

/* --- Navbar Interactivity --- */
function initNavbar() {
  const header = document.querySelector('.header');
  const navToggle = document.getElementById('navToggle');
  
  if (!header) return;

  // Header Scroll State
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.contains('nav-open');
      header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', !isOpen);
      
      // Prevent body scrolling when mobile nav is open
      if (!isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  // Active Link Highlighting
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  let activeFound = false;

  navLinks.forEach(link => {
    // Check if the link href matches the current pathname or ends with the filename
    const linkHref = link.getAttribute('href');
    if (currentPath.includes(linkHref) && linkHref !== '/' && linkHref !== 'index.html') {
      link.classList.add('active');
      activeFound = true;
    } else {
      link.classList.remove('active');
    }
  });

  // Fallback to home if no active match
  if (!activeFound && navLinks.length > 0) {
    // If the path is root or index.html, activate first link
    if (currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '') {
      navLinks[0].classList.add('active');
    }
  }
}

/* --- FAQ Accordion --- */
function initFAQ() {
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.faq-content');
      const isActive = item.classList.contains('active');

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.faq-content');
          if (otherContent) {
            otherContent.style.maxHeight = null;
          }
          otherItem.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current FAQ
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
        header.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --- Testimonials Slider --- */
function initTestimonials() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  
  if (slides.length === 0) return;
  
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.add('active');
        slide.style.display = 'block';
      } else {
        slide.classList.remove('active');
        slide.style.display = 'none';
      }
    });
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    });
  }

  // Auto-slide every 8 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 8000);
}

/* --- Pricing Tier Switcher --- */
function initPricingToggle() {
  const billingToggle = document.getElementById('billingToggle');
  if (!billingToggle) return;

  const starterPrice = document.getElementById('starterPrice');
  const businessPrice = document.getElementById('businessPrice');
  const enterprisePrice = document.getElementById('enterprisePrice');
  const pricePeriods = document.querySelectorAll('.price-amount-period');

  const monthlyPrices = {
    starter: 99,
    business: 299,
    enterprise: 899
  };

  const annualPrices = {
    starter: 79,
    business: 239,
    enterprise: 719
  };

  billingToggle.addEventListener('change', () => {
    const isYearly = billingToggle.checked;
    
    // Toggle active label styles
    const labelMonthly = document.getElementById('labelMonthly');
    const labelYearly = document.getElementById('labelYearly');
    
    if (isYearly) {
      labelYearly.classList.add('active');
      labelMonthly.classList.remove('active');
      
      // Update values
      if (starterPrice) animateValue(starterPrice, monthlyPrices.starter, annualPrices.starter, 300);
      if (businessPrice) animateValue(businessPrice, monthlyPrices.business, annualPrices.business, 300);
      if (enterprisePrice) animateValue(enterprisePrice, monthlyPrices.enterprise, annualPrices.enterprise, 300);
      
      pricePeriods.forEach(p => p.textContent = '/mo, billed annually');
    } else {
      labelMonthly.classList.add('active');
      labelYearly.classList.remove('active');
      
      // Update values
      if (starterPrice) animateValue(starterPrice, annualPrices.starter, monthlyPrices.starter, 300);
      if (businessPrice) animateValue(businessPrice, annualPrices.business, monthlyPrices.business, 300);
      if (enterprisePrice) animateValue(enterprisePrice, annualPrices.enterprise, monthlyPrices.enterprise, 300);
      
      pricePeriods.forEach(p => p.textContent = '/mo');
    }
  });
}

// Subtle value scroll transition for price toggling
function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

/* --- Contact Form Handling --- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusDiv = document.getElementById('formStatus');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset status
    if (statusDiv) {
      statusDiv.className = 'form-status';
      statusDiv.style.display = 'none';
      statusDiv.innerHTML = '';
    }

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const company = document.getElementById('company').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic Validation
    if (!name || !email || !message) {
      showFormStatus('error', 'Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormStatus('error', 'Please enter a valid email address.');
      return;
    }

    // Simulate API request
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Sending Request...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      
      showFormStatus('success', `Thank you, ${name}! Your demo request has been received. Our team will contact you at ${email} within 2 hours.`);
      form.reset();
    }, 1500);
  });

  function showFormStatus(type, message) {
    if (!statusDiv) return;
    statusDiv.textContent = message;
    statusDiv.className = `form-status ${type}`;
    statusDiv.style.display = 'block';
  }
}

/* --- Simulated Shipment Tracking Map on Product Page --- */
function initShipmentTrackingMock() {
  const mapContainer = document.querySelector('.map-simulation');
  if (!mapContainer) return;

  // Add simulated markers and lines dynamically for premium feel
  const routes = [
    { from: { x: 20, y: 35, label: 'L.A. Port (S1)' }, to: { x: 50, y: 70, label: 'Denver Hub (H4)' } },
    { from: { x: 50, y: 70, label: 'Denver Hub (H4)' }, to: { x: 85, y: 40, label: 'Chicago Center (D2)' } }
  ];

  routes.forEach((route, i) => {
    // Nodes
    createMapNode(mapContainer, route.from.x, route.from.y, route.from.label);
    if (i === routes.length - 1) {
      createMapNode(mapContainer, route.to.x, route.to.y, route.to.label);
    }

    // Connect them with line
    const dx = route.to.x - route.from.x;
    const dy = route.to.y - route.from.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;

    const line = document.createElement('div');
    line.className = 'map-route-line';
    line.style.width = `${distance}%`;
    line.style.left = `${route.from.x}%`;
    line.style.top = `${route.from.y}%`;
    line.style.transform = `rotate(${angle}deg)`;
    mapContainer.appendChild(line);

    // Create a moving vehicle
    const vehicle = document.createElement('div');
    vehicle.className = 'truck-marker';
    vehicle.style.left = `${route.from.x}%`;
    vehicle.style.top = `${route.from.y}%`;
    mapContainer.appendChild(vehicle);

    // Simple manual layout animation of truck
    animateTruck(vehicle, route.from, route.to);
  });
}

function createMapNode(container, x, y, label) {
  const node = document.createElement('div');
  node.className = 'map-node';
  node.style.left = `${x}%`;
  node.style.top = `${y}%`;

  const nodeLabel = document.createElement('span');
  nodeLabel.className = 'map-node-label';
  nodeLabel.textContent = label;
  node.appendChild(nodeLabel);

  container.appendChild(node);
}

function animateTruck(element, start, end) {
  let progress = 0;
  const speed = 0.005; // speed parameter

  function step() {
    progress += speed;
    if (progress > 1) progress = 0; // Loop tracking

    const curX = start.x + (end.x - start.x) * progress;
    const curY = start.y + (end.y - start.y) * progress;

    element.style.left = `${curX}%`;
    element.style.top = `${curY}%`;

    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
