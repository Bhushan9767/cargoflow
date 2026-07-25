/**
 * CargoFlow AI - Contact Form Validation and Submission Handlers
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success-card');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const companyInput = document.getElementById('form-company');
      const messageInput = document.getElementById('form-message');
      
      // Reset past error labels
      document.querySelectorAll('.error-prompt').forEach(prompt => prompt.textContent = '');
      document.querySelectorAll('.form-control').forEach(input => input.classList.remove('input-error'));
      
      // Name Check
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Please enter your full name (minimum 2 characters).');
        isValid = false;
      }
      
      // Email Check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'Please enter a valid business email address.');
        isValid = false;
      }
      
      // Company Check
      if (companyInput.value.trim().length < 1) {
        showError(companyInput, 'Please enter your company name.');
        isValid = false;
      }
      
      // Message Check
      if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Please detail your logistics request (minimum 10 characters).');
        isValid = false;
      }
      
      if (isValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          // Re-align form layout to success state
          contactForm.style.display = 'none';
          if (formSuccess) {
            formSuccess.style.display = 'block';
          }
        }, 1000);
      }
    });
  }
  
  function showError(inputElement, message) {
    inputElement.classList.add('input-error');
    const parentNode = inputElement.parentElement;
    const errorPrompt = parentNode.querySelector('.error-prompt');
    if (errorPrompt) {
      errorPrompt.textContent = message;
    }
  }
});
