/**
 * Trading Course Website JavaScript
 * Handles all interactive functionality for the trading course landing page
 */

// Configuration for Google Forms
const CONFIG = {
  googleForms: {
    complete: 'https://docs.google.com/forms/d/e/1FAIpQLSfKzKn1tBrfovCzxrTnfSUZoXa3iBJrfYUy8kOmMt6rPczqaQ/viewform?usp=dialog' // Replace with your actual Google Form URL
  },
  courseInfo: {
    complete: {
      name: 'Complete Trading Course',
      price: '₹10,000',
      originalButtonText: 'Join First Batch Now'
    }
  }
};

// DOM Elements Cache
const elements = {
  mobileMenu: null,
  header: null,
  buyButtons: null
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeElements();
  setupEventListeners();
});

/**
 * Cache DOM elements for better performance
 */
function initializeElements() {
  elements.mobileMenu = document.getElementById('mobileMenu');
  elements.header = document.querySelector('header');
  elements.buyButtons = document.querySelectorAll('button[onclick*="buyNow"]');
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleSmoothScroll);
  });

  // Close mobile menu when clicking on a link
  if (elements.mobileMenu) {
    elements.mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Header scroll effect
  window.addEventListener('scroll', handleHeaderScroll);
}

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
  if (elements.mobileMenu) {
    elements.mobileMenu.classList.toggle('hidden');
  }
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
  if (elements.mobileMenu) {
    elements.mobileMenu.classList.add('hidden');
  }
}

/**
 * Handle smooth scrolling for navigation links
 * @param {Event} e - Click event
 */
function handleSmoothScroll(e) {
  e.preventDefault();
  const targetId = this.getAttribute('href');
  const target = document.querySelector(targetId);
  
  if (target) {
    target.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * Add shadow to header on scroll
 */
function handleHeaderScroll() {
  if (elements.header) {
    if (window.scrollY > 100) {
      elements.header.classList.add('shadow-lg');
    } else {
      elements.header.classList.remove('shadow-lg');
    }
  }
}

/**
 * Smooth scroll to pricing section
 */
function scrollToPricing() {
  const pricingSection = document.getElementById('pricing');
  if (pricingSection) {
    pricingSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * Smooth scroll to course section
 */
function scrollToCourse() {
  const courseSection = document.getElementById('course');
  if (courseSection) {
    courseSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * Toggle FAQ visibility
 * @param {number} id - FAQ item ID
 */
function toggleFAQ(id) {
  const answer = document.getElementById(`faq-answer-${id}`);
  const icon = document.getElementById(`faq-icon-${id}`);
  
  if (answer && icon) {
    answer.classList.toggle('hidden');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
  }
}

/**
 * Handle course purchase - redirect to Google Forms
 * @param {string} plan - Course plan type ('complete')
 */
function buyNow(plan) {
  // Check if Google Form URL is configured
  if (!CONFIG.googleForms[plan] || CONFIG.googleForms[plan] === 'YOUR_GOOGLE_FORM_URL_HERE') {
    showNotification('Please configure your Google Form URL first!', 'warning');
    return;
  }

  // Validate plan
  if (!CONFIG.googleForms[plan]) {
    showNotification('Course not found. Please try again.', 'error');
    return;
  }

  // Get the button that was clicked
  const button = event.target.closest('button');
  if (!button) return;

  // Show loading state
  showLoadingState(button, plan);

  // Track the purchase attempt (for analytics)
  trackPurchaseAttempt(plan);

  // Redirect to Google Form after short delay
  setTimeout(() => {
    window.open(CONFIG.googleForms[plan], '_blank');
    
    // Reset button after redirect
    setTimeout(() => {
      resetButtonState(button, plan);
    }, 2000);
  }, 500);
}

/**
 * Show loading state on buy button
 * @param {HTMLElement} button - Button element
 * @param {string} plan - Course plan type
 */
function showLoadingState(button, plan) {
  button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Opening Form...';
  button.disabled = true;
  button.classList.add('opacity-75', 'cursor-not-allowed');
}

/**
 * Reset button to original state
 * @param {HTMLElement} button - Button element
 * @param {string} plan - Course plan type
 */
function resetButtonState(button, plan) {
  const courseInfo = CONFIG.courseInfo[plan];
  if (courseInfo) {
    // Restore original button text for complete course
    if (plan === 'complete') {
      button.innerHTML = '<i class="fas fa-rocket"></i>' + courseInfo.originalButtonText;
    }
  }
  
  button.disabled = false;
  button.classList.remove('opacity-75', 'cursor-not-allowed');
}

/**
 * Show notification to user
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${getNotificationClasses(type)}`;
  notification.innerHTML = `
    <div class="flex items-center">
      <i class="fas ${getNotificationIcon(type)} mr-2"></i>
      <span>${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-lg">&times;</button>
    </div>
  `;

  // Add to page
  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

/**
 * Get CSS classes for notification type
 * @param {string} type - Notification type
 * @returns {string} CSS classes
 */
function getNotificationClasses(type) {
  const classes = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
    warning: 'bg-yellow-500 text-gray-900'
  };
  return classes[type] || classes.info;
}

/**
 * Get icon for notification type
 * @param {string} type - Notification type
 * @returns {string} Font Awesome icon class
 */
function getNotificationIcon(type) {
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    info: 'fa-info-circle',
    warning: 'fa-exclamation-triangle'
  };
  return icons[type] || icons.info;
}

/**
 * Track purchase attempt for analytics
 * @param {string} plan - Course plan type
 */
function trackPurchaseAttempt(plan) {
  // Here you can add analytics tracking
  // Example: Google Analytics, Facebook Pixel, etc.
  console.log(`Purchase attempt tracked: ${plan} course`);
  
  // Example Google Analytics tracking (if gtag is available)
  if (typeof gtag !== 'undefined') {
    gtag('event', 'begin_checkout', {
      'currency': 'INR',
      'value': 10000,
      'items': [{
        'item_id': plan,
        'item_name': CONFIG.courseInfo[plan].name,
        'category': 'Course',
        'price': 10000,
        'quantity': 1
      }]
    });
  }
}

/**
 * Utility function to update Google Form URLs
 * @param {string} plan - Course plan type
 * @param {string} formUrl - New Google Form URL
 */
function updateGoogleFormUrl(plan, formUrl) {
  if (CONFIG.googleForms[plan]) {
    CONFIG.googleForms[plan] = formUrl;
    console.log(`Updated ${plan} course form URL`);
  }
}

/**
 * Get current Google Form URLs (for debugging)
 * @returns {object} Current form URLs
 */
function getGoogleFormUrls() {
  return CONFIG.googleForms;
}

// Expose functions globally for inline event handlers
window.toggleMobileMenu = toggleMobileMenu;
window.scrollToPricing = scrollToPricing;
window.scrollToCourse = scrollToCourse;
window.toggleFAQ = toggleFAQ;
window.buyNow = buyNow;

// Expose utility functions for external use
window.updateGoogleFormUrl = updateGoogleFormUrl;
window.getGoogleFormUrls = getGoogleFormUrls;
