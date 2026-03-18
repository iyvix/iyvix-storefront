// Enhanced Shopify Theme Scripts
document.addEventListener('DOMContentLoaded', function() {
  // === Intersection Observer - Element Reveal Animation ===
  const setupRevealAnimation = () => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  };

  // === Custom Cursor ===
  const setupCustomCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'shop-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    const cursorStyles = {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      position: 'fixed',
      top: '0',
      left: '0',
      background: '#c9a84c',
      pointerEvents: 'none',
      transform: 'translate(-50%, -50%)',
      zIndex: '9999',
      transition: 'opacity 0.1s ease'
    };

    Object.assign(cursor.style, cursorStyles);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
    });
  };

  // === Form Enhancements ===
  const setupFormEnhancements = () => {
    const inputs = document.querySelectorAll('input, textarea, select');

    inputs.forEach((input) => {
      input.addEventListener('focus', function() {
        this.style.borderColor = '#c9a84c';
        this.style.background = 'rgba(255, 255, 255, 0.08)';
      });

      input.addEventListener('blur', function() {
        this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        this.style.background = 'rgba(255, 255, 255, 0.05)';
      });
    });
  };

  // === Product Gallery ===
  const setupProductGallery = () => {
    const thumbnails = document.querySelectorAll('.product-page img + div img');
    const mainImage = document.querySelector('.product-page .media > img');

    if (mainImage && thumbnails.length > 0) {
      thumbnails.forEach((thumb) => {
        thumb.style.cursor = 'pointer';
        thumb.addEventListener('click', function() {
          const src = this.src;
          mainImage.style.opacity = '0.5';
          const newImg = new Image();
          newImg.onload = function() {
            mainImage.src = src;
            mainImage.style.opacity = '1';
          };
          newImg.src = src;
        });

        thumb.addEventListener('mouseenter', function() {
          this.style.borderColor = '#c9a84c';
        });

        thumb.addEventListener('mouseleave', function() {
          this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        });
      });
    }
  };

  // === Smooth Scroll ===
  const setupSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  };

  // === Cart Item Count Update ===
  const updateCartCount = () => {
    const cartLinks = document.querySelectorAll('a[href="/cart"]');
    // This would typically be done via AJAX, but for now we'll rely on page reload
    // In a real implementation, you'd fetch cart data and update the count
  };

  // === Error Boundary ===
  const safeExecute = (fn, name) => {
    try {
      fn();
    } catch (error) {
      console.warn(`[IYVIX Theme] Error in ${name}:`, error);
    }
  };

  // Initialize all features
  safeExecute(setupRevealAnimation, 'Reveal Animation');
  safeExecute(setupCustomCursor, 'Custom Cursor');
  safeExecute(setupFormEnhancements, 'Form Enhancements');
  safeExecute(setupProductGallery, 'Product Gallery');
  safeExecute(setupSmoothScroll, 'Smooth Scroll');
  safeExecute(updateCartCount, 'Cart Count');
});

// === Utility: Debounce ===
function debounce(func, wait) {
  let timeout;
  return function() {
    clearTimeout(timeout);
    timeout = setTimeout(func, wait);
  };
}

// === Utility: Query Closest ===
if (!Element.prototype.closest) {
  Element.prototype.closest = function(s) {
    let el = this;
    while (el) {
      if (el.matches(s)) return el;
      el = el.parentElement;
    }
  };
}
