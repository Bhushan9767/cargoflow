/**
 * CargoFlow AI - Navbar and Navigation Control
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');
  
  // 1. Header Shrink & Back to Top Scroll Actions
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
    
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });
  
  // 2. Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }
  
  // 3. Highlight Active Navigation Link
  const currentPath = window.location.pathname;
  const pageName = currentPath.split("/").pop();
  
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    const itemHref = item.getAttribute('href');
    if (itemHref === pageName || (pageName === '' && itemHref === 'index.html')) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // 4. Back To Top Trigger Click
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
