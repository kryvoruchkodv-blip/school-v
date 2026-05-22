// ============================================
// Sticky Header Shadow on Scroll
// ============================================

window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// Teachers Filter (teachers.html)
// ============================================

const teacherFilterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const teacherCards = document.querySelectorAll('.teacher-card[data-category]');

if (teacherFilterButtons.length > 0) {
    teacherFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            teacherFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter teacher cards
            teacherCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// Schedule Tabs (schedule.html)
// ============================================

const scheduleTabs = document.querySelectorAll('.schedule-tab');
const scheduleContents = document.querySelectorAll('.schedule-content');

if (scheduleTabs.length > 0) {
    scheduleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            scheduleTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            const targetClass = tab.getAttribute('data-class');
            
            // Show corresponding schedule content
            scheduleContents.forEach(content => {
                content.classList.remove('active');
                
                if (content.id === 'schedule-' + targetClass) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// ============================================
// Gallery Filter (gallery.html)
// ============================================

const galleryFilterButtons = document.querySelectorAll('.gallery-filter-section .filter-btn');
const galleryImages = document.querySelectorAll('.gallery-image[data-category]');

if (galleryFilterButtons.length > 0) {
    galleryFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            galleryFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-category');
            
            // Filter gallery images
            galleryImages.forEach(image => {
                const category = image.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    image.style.display = 'block';
                    setTimeout(() => {
                        image.style.opacity = '1';
                        image.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    image.style.opacity = '0';
                    image.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        image.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// Gallery Lightbox (gallery.html)
// ============================================

const galleryItems = document.querySelectorAll('.gallery-image');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxDescription = document.querySelector('.lightbox-description');

if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const bgStyle = item.style.background;
            const title = item.querySelector('.gallery-caption h3')?.textContent || '';
            const description = item.querySelector('.gallery-caption p')?.textContent || '';
            
            lightboxImage.style.background = bgStyle;
            lightboxImage.style.height = '500px';
            lightboxImage.style.borderRadius = '12px';
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// ============================================
// News Search (news.html)
// ============================================

const newsSearchInput = document.querySelector('#news-search');
const newsCards = document.querySelectorAll('.news-card');

if (newsSearchInput && newsCards.length > 0) {
    newsSearchInput.addEventListener('keyup', (e) => {
        const searchValue = e.target.value.toLowerCase();
        
        newsCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = card.querySelector('p')?.textContent.toLowerCase() || '';
            
            if (title.includes(searchValue) || description.includes(searchValue)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
}

// ============================================
// News Category Filter (news.html)
// ============================================

const newsFilterButtons = document.querySelectorAll('.news-filter-section .filter-btn');
const newsCardsFilter = document.querySelectorAll('.news-card[data-category]');

if (newsFilterButtons.length > 0) {
    newsFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            newsFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-category');
            
            // Filter news cards
            newsCardsFilter.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// Contact Form Validation (contacts.html)
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form elements
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
        
        let isValid = true;
        
        // Validate name
        if (name.value.trim() === '') {
            showError(name, 'Будь ласка, введіть ваше ім\'я');
            isValid = false;
        }
        
        // Validate email
        if (email.value.trim() === '') {
            showError(email, 'Будь ласка, введіть email');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'Будь ласка, введіть коректний email');
            isValid = false;
        }
        
        // Validate subject
        if (subject.value === '') {
            showError(subject, 'Будь ласка, оберіть тему');
            isValid = false;
        }
        
        // Validate message
        if (message.value.trim() === '') {
            showError(message, 'Будь ласка, введіть повідомлення');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            const formSuccess = document.getElementById('formSuccess');
            formSuccess.classList.add('active');
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('active');
            }, 5000);
        }
    });
    
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        errorMessage.textContent = message;
        input.style.borderColor = '#dc2626';
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Remove error styling on input
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
            const errorMessage = input.parentElement.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.textContent = '';
            }
        });
    });
}

// ============================================
// FAQ Accordion (admission.html)
// ============================================

const faqItems = document.querySelectorAll('.faq-item');

if (faqItems.length > 0) {
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('open')) {
                    otherItem.classList.remove('open');
                }
            });
            
            // Toggle current item
            item.classList.toggle('open');
        });
    });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Add Fade-in Animation on Scroll
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.card, .stat-card, .achievement-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Active Link Highlighting Based on Current Page
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Table Row Hover Effect (schedule.html)
// ============================================

const tableRows = document.querySelectorAll('.schedule-table tbody tr');

if (tableRows.length > 0) {
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.transform = 'scale(1.02)';
            row.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
        
        row.addEventListener('mouseleave', () => {
            row.style.transform = 'scale(1)';
            row.style.boxShadow = 'none';
        });
    });
}

// ============================================
// Counter Animation for Stats
// ============================================

const statNumbers = document.querySelectorAll('.stat-number');

if (statNumbers.length > 0) {
    const animateCounter = (element) => {
        const target = element.textContent.replace(/[^0-9]/g, '');
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = element.textContent;
            }
        };
        
        updateCounter();
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// ============================================
// Loading Animation
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Console Message
// ============================================

console.log('%c🎓 Сучасна школа', 'font-size: 24px; color: #facc15; font-weight: bold;');
console.log('%cОсвіта для майбутнього', 'font-size: 14px; color: #0f172a;');
