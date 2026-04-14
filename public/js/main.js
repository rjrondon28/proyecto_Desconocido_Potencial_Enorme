// ===== Mobile Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const dropdowns = document.querySelectorAll('.dropdown');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link (except dropdown parents)
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Don't close if it's a dropdown parent
    if (!link.parentElement.classList.contains('dropdown')) {
      navMenu.classList.remove('active');
    }
  });
});

// ===== Dropdown Toggle for Mobile =====
dropdowns.forEach(dropdown => {
  const dropdownLink = dropdown.querySelector('.nav-link');

  dropdownLink.addEventListener('click', (e) => {
    // Only prevent default and toggle on mobile
    if (window.innerWidth <= 768) {
      e.preventDefault();
      dropdown.classList.toggle('active');

      // Close other dropdowns
      dropdowns.forEach(otherDropdown => {
        if (otherDropdown !== dropdown) {
          otherDropdown.classList.remove('active');
        }
      });
    }
  });
});

// Close dropdowns when clicking submenu items
document.querySelectorAll('.dropdown-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  });
});

// ===== Active Navigation Link Based on Current Page =====
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    link.classList.remove('active');
    const linkPath = link.getAttribute('href');

    // Check if it's the home page
    if ((currentPath === '/' || currentPath === '/index.html') && linkPath === '/') {
      link.classList.add('active');
    }
    // Check if it matches current page
    else if (linkPath !== '/' && currentPath.includes(linkPath)) {
      link.classList.add('active');
    }
  });
}

// Call on page load
setActiveNavLink();

// ===== Gallery Dynamic Loading =====
function loadGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  if (!galleryGrid) return; // Exit if gallery grid doesn't exist on this page

  // List of actual gallery images from the motessori archivos folder
  const galleryImages = [
    'WhatsApp Image 2025-10-12 at 12.17.18 AM.jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (1).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (2).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (3).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (4).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (5).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (6).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (7).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (8).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (9).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (10).jpeg',
    'WhatsApp Image 2025-10-12 at 12.17.18 AM (11).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.15 AM.jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.15 AM (1).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.15 AM (2).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.15 AM (3).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.16 AM.jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.16 AM (1).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.16 AM (2).jpeg',
    'WhatsApp Image 2025-10-12 at 12.19.16 AM (3).jpeg',
  ];

  galleryImages.forEach((imageName, index) => {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML = `<img src="/images/gallery/${imageName}" alt="Gallery Image ${index + 1}">`;
    galleryGrid.appendChild(galleryItem);
  });
}

// ===== Form Submissions =====

// Enrollment Form
const enrollmentForm = document.getElementById('enrollmentForm');
if (enrollmentForm) {
  enrollmentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    parentName: document.getElementById('parentName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    childName: document.getElementById('childName').value,
    childAge: document.getElementById('childAge').value,
    program: document.getElementById('program').value,
    location: document.getElementById('location').value,
    message: document.getElementById('message').value
  };

  try {
    const response = await fetch('/api/enrollment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (result.success) {
      alert('Thank you for your enrollment inquiry! We will contact you soon.');
      e.target.reset();
    } else {
      alert('There was an error submitting your inquiry. Please try again.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('There was an error submitting your inquiry. Please try again.');
  }
  });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById('contactName').value,
    email: document.getElementById('contactEmail').value,
    phone: document.getElementById('contactPhone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('contactMessage').value
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (result.success) {
      alert('Thank you for contacting us! We will get back to you soon.');
      e.target.reset();
    } else {
      alert('There was an error sending your message. Please try again.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('There was an error sending your message. Please try again.');
  }
  });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    email: document.getElementById('newsletterEmail').value
  };

  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (result.success) {
      alert('Successfully subscribed to our newsletter!');
      e.target.reset();
    } else {
      if (result.message === 'Email already subscribed') {
        alert('This email is already subscribed to our newsletter.');
      } else {
        alert('There was an error subscribing. Please try again.');
      }
    }
  } catch (error) {
    console.error('Error:', error);
    alert('There was an error subscribing. Please try again.');
  }
  });
}

// ===== Scroll Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Observe all cards
document.querySelectorAll('.program-card, .location-card').forEach(card => {
  observer.observe(card);
});

// ===== Initialize on Page Load =====
window.addEventListener('DOMContentLoaded', () => {
  loadGallery();
});

// ===== Header Shadow on Scroll =====
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
  }
});

// ===== Statistics Counter Animation =====
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000; // 2 seconds
  const increment = target / (duration / 16); // 60fps
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };

  updateCounter();
}

// Observe stats section for counter animation
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
          animateCounter(stat);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);
}
