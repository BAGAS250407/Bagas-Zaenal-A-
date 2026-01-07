// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.style.opacity = '0';
    preloader.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 1000);
});

// ============================================
// TYPING EFFECT
// ============================================
const typingText = document.getElementById('typingText');
const words = ['Mahasiswa Fasilkom', 'Web Developer', 'Tech Enthusiast', 'Content Creator'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isPaused = false;

function typeEffect() {
  if (isPaused) return;

  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      isPaused = true;
      setTimeout(() => {
        isPaused = false;
        setTimeout(typeEffect, 1500);
      }, 1500);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

// Start typing effect after page load
setTimeout(typeEffect, 1500);

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  // Add background on scroll
  if (currentScroll > 50) {
    header.classList.add('navbar-fixed');
  } else {
    header.classList.remove('navbar-fixed');
  }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('hamburger-active');
  navMenu.classList.toggle('hidden');

  // Toggle body scroll
  document.body.style.overflow = hamburger.classList.contains('hamburger-active') ? 'hidden' : '';
});

// Close menu when clicking links
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('hamburger-active');
    navMenu.classList.add('hidden');
    document.body.style.overflow = '';
  });
});

// ============================================
// DARK MODE TOGGLE
// ============================================
const darkToggle = document.getElementById('dark-toggle');
const html = document.documentElement;

// Function to apply theme
function applyTheme(theme) {
  if (theme === 'dark') {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}

// Function to get current theme
function getCurrentTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Initialize theme on page load
function initTheme() {
  const currentTheme = getCurrentTheme();
  applyTheme(currentTheme);
}

// Toggle theme function
function toggleTheme() {
  const isDark = html.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

// Event listener for dark mode toggle
darkToggle.addEventListener('click', toggleTheme);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    applyTheme(e.matches ? 'dark' : 'light');
  }
});

// Initialize theme when page loads
document.addEventListener('DOMContentLoaded', initTheme);

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTop.style.opacity = '1';
    backToTop.style.visibility = 'visible';
    backToTop.style.transform = 'translateY(0)';
    backToTop.classList.remove('hidden');
    backToTop.classList.add('flex');
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
    backToTop.style.transform = 'translateY(20px)';
    backToTop.classList.add('hidden');
    backToTop.classList.remove('flex');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });

      // Close mobile menu if open
      if (window.innerWidth < 1024) {
        hamburger.classList.remove('hamburger-active');
        navMenu.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }
  });
});

// ============================================
// GALLERY FILTER & LIGHTBOX
// ============================================
function initGallery() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentIndex = 0;
  let filteredItems = [];

  // Filter functionality
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Update active button - RED THEME
      filterButtons.forEach((btn) => {
        btn.classList.remove('active', 'bg-red-600', 'text-white');
        btn.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
      });

      button.classList.add('active', 'bg-red-600', 'text-white');
      button.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');

      const filter = button.getAttribute('data-filter');

      // Filter items
      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Lightbox functionality
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h3')?.textContent || '';
      const desc = item.querySelector('p')?.textContent || '';
      const category = item.getAttribute('data-category');

      // Get all visible items for navigation
      filteredItems = Array.from(document.querySelectorAll('.gallery-item[style*="display: block"], .gallery-item:not([style*="display: none"])'));
      currentIndex = filteredItems.indexOf(item);

      // Show lightbox
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;

      // RED THEME - Different shades for different categories
      let tagColor = 'bg-red-600';
      if (category === 'project') tagColor = 'bg-red-700';
      if (category === 'hobi') tagColor = 'bg-red-800';

      lightboxCaption.innerHTML = `
                <h3 class="font-bold text-xl">${title}</h3>
                <p class="text-gray-300 mt-1">${desc}</p>
                <span class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${tagColor} text-white">
                    ${category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
            `;

      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  closeLightbox.addEventListener('click', () => {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  });

  // Close lightbox on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      document.body.style.overflow = '';
    }
  });

  // Navigation buttons
  prevBtn.addEventListener('click', () => {
    if (filteredItems.length > 0) {
      currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
      const item = filteredItems[currentIndex];
      const img = item.querySelector('img');
      const title = item.querySelector('h3')?.textContent || '';
      const desc = item.querySelector('p')?.textContent || '';
      const category = item.getAttribute('data-category');

      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;

      let tagColor = 'bg-red-600';
      if (category === 'project') tagColor = 'bg-red-700';
      if (category === 'hobi') tagColor = 'bg-red-800';

      lightboxCaption.innerHTML = `
                <h3 class="font-bold text-xl">${title}</h3>
                <p class="text-gray-300 mt-1">${desc}</p>
                <span class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${tagColor} text-white">
                    ${category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
            `;
    }
  });

  nextBtn.addEventListener('click', () => {
    if (filteredItems.length > 0) {
      currentIndex = (currentIndex + 1) % filteredItems.length;
      const item = filteredItems[currentIndex];
      const img = item.querySelector('img');
      const title = item.querySelector('h3')?.textContent || '';
      const desc = item.querySelector('p')?.textContent || '';
      const category = item.getAttribute('data-category');

      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;

      let tagColor = 'bg-red-600';
      if (category === 'project') tagColor = 'bg-red-700';
      if (category === 'hobi') tagColor = 'bg-red-800';

      lightboxCaption.innerHTML = `
                <h3 class="font-bold text-xl">${title}</h3>
                <p class="text-gray-300 mt-1">${desc}</p>
                <span class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${tagColor} text-white">
                    ${category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
            `;
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
      } else if (e.key === 'ArrowLeft') {
        prevBtn.click();
      } else if (e.key === 'ArrowRight') {
        nextBtn.click();
      }
    }
  });
}

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (name && email && message) {
    // Prepare WhatsApp message
    const whatsappMessage = `Halo, saya ${name} (${email}). ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/6283148491443?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Show success message
    alert('Mengarahkan ke WhatsApp... Silakan kirim pesan Anda di WhatsApp.');

    // Reset form
    contactForm.reset();
  } else {
    alert('Harap isi semua field terlebih dahulu.');
  }
});

// ============================================
// ANIMATE ON SCROLL
// ============================================
function animateOnScroll() {
  const elements = document.querySelectorAll('.skill-card');

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
}

// Set initial state
document.querySelectorAll('.skill-card').forEach((element) => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// ============================================
// INITIALIZE EVERYTHING
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initGallery();
  animateOnScroll();

  // Initial check for scroll animations
  window.addEventListener('scroll', animateOnScroll);

  // Add header-scrolled class for mobile menu
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 10) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
});
