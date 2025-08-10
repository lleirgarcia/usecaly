// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Email submission handling
    const submitButtons = document.querySelectorAll('.btn-primary');

    submitButtons.forEach((button) => {
      const form = button.closest('form');
      const input = form ? form.querySelector('input[type="email"]') : document.querySelector('input[type="email"]');

      // Click
      button.addEventListener('click', function (e) {
        // Si hay form con action (Formspree), no bloquear
        if (form && form.getAttribute('action')) {
          // Deja que el submit ocurra y lo intercepta el listener de 'submit'
          return;
        }

        // Sin form: usar envío simulado
        e.preventDefault();
        handleEmailSubmission(input ? input.value : '', this);
      });

      // Enter en el input: igual lógica
      if (input) {
        input.addEventListener('keypress', function (e) {
          if (e.key === 'Enter') {
            if (form && form.getAttribute('action')) {
              // Deja que el submit ocurra y lo intercepta el listener de 'submit'
              return;
            }
            e.preventDefault();
            handleEmailSubmission(input.value, button);
          }
        });
      }
    });

    // Interceptar formularios de Formspree (evitar redirect)
    const formspreeForms = document.querySelectorAll('form[action^="https://formspree.io/"]');
    formspreeForms.forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput && !isValidEmail(emailInput.value)) {
          showNotification('Please enter a valid email address.', 'error');
          return;
        }

        const data = new FormData(form);
        try {
          const res = await fetch(form.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
          });

          if (res.ok) {
            showNotification('Thanks! We will contact you soon.', 'success');
            form.reset();
          } else {
            showNotification('Something went wrong. Please try again.', 'error');
          }
        } catch {
          showNotification('Network error. Try again later.', 'error');
        }
      });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }

        lastScrollTop = scrollTop;
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.step-card, .feature-card, .life-area');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Progress Diagram Interactions
    const lifeAreas = document.querySelectorAll('.life-area');
    const progressReport = document.querySelector('.progress-report');

    lifeAreas.forEach((area) => {
        area.addEventListener('mouseenter', function() {
            // Add glow effect to the area
            this.style.boxShadow = '0 8px 25px rgba(78, 205, 196, 0.3)';
        });

        area.addEventListener('mouseleave', function() {
            // Remove glow effect
            this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });

    // Progress Report hover effect
    if (progressReport) {
        progressReport.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)';
        });

        progressReport.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
    }
});

// Email submission handler
function handleEmailSubmission(email, button) {
    const originalText = button.textContent;
    
    // Basic email validation
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }

    // Show loading state
    button.textContent = 'Sending...';
    button.disabled = true;

    // Simulate API call (replace with actual API endpoint)
    setTimeout(() => {
        // Success simulation
        showNotification('Thank you! We\'ll be in touch soon.', 'success');
        
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
        
        // Clear input
        const input = button.previousElementSibling || button.parentElement.querySelector('input[type="email"]');
        if (input) {
            input.value = '';
        }
    }, 1500);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--mint-green)' : type === 'error' ? '#EF4444' : 'var(--turquoise)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.step-card, .feature-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        });
    }
});
