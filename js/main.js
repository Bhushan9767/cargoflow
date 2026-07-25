/**
 * CargoFlow AI - Main Interactive Functions
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Cargo Tracking Console Database and Query Logic
  // ==========================================================================
  const trackingForm = document.getElementById('tracking-form');
  const trackingResult = document.getElementById('tracking-result');
  const errorMsg = document.getElementById('tracking-error');
  
  const shipmentDb = {
    'CF-104-AI': {
      account: 'Vortex Industrial Ltd',
      carrier: 'DHL Freight (Ocean Bulk)',
      origin: 'Port of Oakland (OAK-2)',
      destination: 'Distribution Hub Chicago (CHI-5)',
      operator: 'Sarah Jenkins',
      operatorTitle: 'Vessel Operations Chief',
      operatorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'In Transit - Ohio Rail Hub',
      steps: [
        { label: 'Booking Registered & Manifest Approved', time: 'July 24, 09:30 AM', done: true },
        { label: 'Container Loaded & Customs Cleared', time: 'July 24, 02:45 PM', done: true },
        { label: 'Vessel Departed Port of Oakland', time: 'July 25, 01:15 AM', done: true },
        { label: 'In Transit (Ohio Rail Junction)', time: 'Estimated: July 26', current: true },
        { label: 'Arrived Chicago CHI-5 & Billed', time: 'Scheduled: July 27', pending: true }
      ]
    },
    'CF-240-AI': {
      account: 'Clarity Global Warehouses',
      carrier: 'FedEx Express (Air Freight)',
      origin: 'Heathrow Airport Cargo Hub',
      destination: 'Fulfillment Terminal Tokyo (TYO-9)',
      operator: 'Marcus Vance',
      operatorTitle: 'Air Dispatch Director',
      operatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'Delivered',
      steps: [
        { label: 'Booking Registered & Manifest Approved', time: 'July 22, 10:00 AM', done: true },
        { label: 'Air Container Cargo Checked In', time: 'July 22, 04:30 PM', done: true },
        { label: 'Customs paperwork cleared', time: 'July 23, 08:00 AM', done: true },
        { label: 'In Transit (Transpacific Air Route)', time: 'July 23, 02:00 PM', done: true },
        { label: 'Delivered & Invoice Generated', time: 'July 24, 11:20 AM', done: true }
      ]
    }
  };

  if (trackingForm) {
    trackingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const trackingInput = document.getElementById('tracking-input');
      const query = trackingInput.value.trim().toUpperCase();
      
      // Reset errors & results
      if (errorMsg) errorMsg.textContent = '';
      if (trackingResult) {
        trackingResult.style.display = 'none';
        trackingResult.innerHTML = '';
      }
      
      const submitBtn = trackingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        if (shipmentDb[query]) {
          const data = shipmentDb[query];
          renderTrackerResult(data, query);
        } else {
          if (errorMsg) {
            errorMsg.textContent = 'Invalid ID. Test manifests: "CF-104-AI" or "CF-240-AI".';
          }
        }
      }, 600);
    });
  }

  function renderTrackerResult(data, id) {
    if (!trackingResult) return;
    
    let stepsHtml = '';
    data.steps.forEach(step => {
      let iconHtml = '';
      let textClass = 'text-slate-400';
      
      if (step.done) {
        iconHtml = '<div class="timeline-dot done"><i class="fas fa-check"></i></div>';
        textClass = 'text-slate-800 font-semibold';
      } else if (step.current) {
        iconHtml = '<div class="timeline-dot current node-pulse"></div>';
        textClass = 'text-forest-900 font-extrabold';
      } else {
        iconHtml = '<div class="timeline-dot pending"></div>';
        textClass = 'text-slate-400';
      }
      
      stepsHtml += `
        <div class="timeline-item">
          ${iconHtml}
          <div class="timeline-content">
            <span class="${textClass}">${step.label}</span>
            <span class="timeline-time">${step.time}</span>
          </div>
        </div>
      `;
    });

    trackingResult.innerHTML = `
      <div class="result-header">
        <div class="header-main">
          <div class="result-icon"><i class="fas fa-box"></i></div>
          <div class="result-title">
            <h4>${data.account}</h4>
            <span>ID: ${id}</span>
          </div>
        </div>
        <span class="carrier-badge">${data.carrier}</span>
      </div>
      
      <div class="result-details">
        <div class="detail-col">
          <span class="detail-label">Origin Location</span>
          <span class="detail-val"><i class="fas fa-map-marker-alt text-slate-400"></i> ${data.origin}</span>
        </div>
        <div class="detail-col">
          <span class="detail-label">Destination Node</span>
          <span class="detail-val"><i class="fas fa-map-marker-alt text-forest-500"></i> ${data.destination}</span>
        </div>
      </div>
      
      <div class="timeline-wrapper">
        ${stepsHtml}
      </div>
      
      <div class="result-footer">
        <div class="operator-profile">
          <img src="${data.operatorAvatar}" alt="${data.operator}">
          <div class="operator-info">
            <span class="operator-name">${data.operator}</span>
            <span class="operator-title">${data.operatorTitle}</span>
          </div>
        </div>
        <span class="status-verified"><i class="fas fa-shield-alt text-forest-500"></i> Verified API Manifest</span>
      </div>
    `;
    
    trackingResult.style.display = 'block';
  }

  // ==========================================================================
  // 2. FAQ Accordion Control (Home and Pricing FAQ)
  // ==========================================================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  
  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const isOpen = parent.classList.contains('active');
      
      // Close other active FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const icon = item.querySelector('.faq-icon i');
        if (icon) {
          icon.className = 'fas fa-chevron-down';
        }
      });
      
      if (!isOpen) {
        parent.classList.add('active');
        const icon = trigger.querySelector('.faq-icon i');
        if (icon) {
          icon.className = 'fas fa-chevron-up';
        }
      }
    });
  });

  // ==========================================================================
  // 3. Pricing Toggle Logic (Monthly vs Annual rates)
  // ==========================================================================
  const billingToggle = document.getElementById('billing-toggle');
  
  if (billingToggle) {
    const starterPrice = document.getElementById('starter-price');
    const businessPrice = document.getElementById('business-price');
    const starterPeriod = document.getElementById('starter-period');
    const businessPeriod = document.getElementById('business-period');
    
    billingToggle.addEventListener('change', () => {
      if (billingToggle.checked) {
        // Yearly active
        if (starterPrice) starterPrice.textContent = '$39';
        if (businessPrice) businessPrice.textContent = '$99';
        if (starterPeriod) starterPeriod.textContent = '/mo billed annually';
        if (businessPeriod) businessPeriod.textContent = '/mo billed annually';
      } else {
        // Monthly active
        if (starterPrice) starterPrice.textContent = '$49';
        if (businessPrice) businessPrice.textContent = '$129';
        if (starterPeriod) starterPeriod.textContent = '/mo billed monthly';
        if (businessPeriod) businessPeriod.textContent = '/mo billed monthly';
      }
    });
  }
});
