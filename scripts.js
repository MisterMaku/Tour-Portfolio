// CURRENT YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// HAMBURGER MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', false);
    });
});

// ACTIVE NAV LINK AND BACK TO TOP
const backToTop = document.getElementById('backToTop');
const sections = document.querySelectorAll('section');
const navLinksItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    let currentSection = 'home';
    
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
            currentSection = section.id;
        }
    });
    
    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
    
    // Show/hide back to top button
    backToTop.classList.toggle('show', window.scrollY > 300);
}

window.addEventListener('scroll', updateActiveNav);

// BACK TO TOP FUNCTIONALITY
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// DARK/LIGHT MODE TOGGLE
function setupThemeToggle(buttonId) {
    const themeToggle = document.getElementById(buttonId);
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Update icon based on saved theme
    if (savedTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        // Toggle dark mode class
        document.body.classList.toggle('dark-mode');
        
        // Update all theme icons
        document.querySelectorAll('.theme-toggle i').forEach(icon => {
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                // Save preference to localStorage
                localStorage.setItem('theme', 'dark');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                // Save preference to localStorage
                localStorage.setItem('theme', 'light');
            }
        });
    });
}

// Initialize both theme toggles
setupThemeToggle('themeToggle');
setupThemeToggle('themeToggle2');

// Apply saved theme on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
} else {
    document.body.classList.remove('dark-mode');
}

// GALLERY MODAL FUNCTIONALITY
function initGalleryModal() {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'gallery-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-label', 'Image preview');
            
            // Create modal image
            const modalImg = document.createElement('img');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            
            modal.appendChild(modalImg);
            document.body.appendChild(modal);
            
            // Close modal on click or escape key
            const closeModal = () => {
                modal.remove();
                document.body.style.overflow = '';
            };
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target === modalImg) {
                    closeModal();
                }
            });
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
            
            // Close on escape key
            document.addEventListener('keydown', function esc(e) {
                if (e.key === 'Escape') {
                    closeModal();
                    document.removeEventListener('keydown', esc);
                }
            });
        });
    });
}

// SMOOTH SCROLL FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.offsetTop;
            const offsetPosition = elementPosition - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// INITIALIZE ON DOM LOAD
document.addEventListener('DOMContentLoaded', () => {
    updateActiveNav(); // Set initial active nav
    initGalleryModal(); // Initialize gallery modal functionality
    
    // Add slight delay to ensure DOM is fully loaded
    setTimeout(() => {
        // Make sure all images are visible
        document.querySelectorAll('img').forEach(img => {
            img.style.opacity = '1';
        });
    }, 100);
});