// Main JavaScript File for Common Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Check for saved theme preference or use preferred color scheme
        const savedTheme = localStorage.getItem('theme') || 
                           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.checked = true;
        }
        
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                showToast('Dark mode enabled');
            } else {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                showToast('Light mode enabled');
            }
        });
    }
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });
    
    // Anonymous Report Checkbox
    const anonymousCheckbox = document.getElementById('anonymous');
    const personalInfoSection = document.getElementById('personalInfoSection');
    if (anonymousCheckbox && personalInfoSection) {
        anonymousCheckbox.addEventListener('change', function() {
            if (this.checked) {
                personalInfoSection.style.display = 'none';
            } else {
                personalInfoSection.style.display = 'block';
            }
        });
    }
});

// Toast Notification Function
function showToast(message, type = 'success', duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.className = toast.className.replace('show', '');
    }, duration);
}

// Form Submission Handler
function handleFormSubmit(formId, successMessage) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(() => {
                showToast(successMessage);
                form.reset();
            }, 1000);
        });
    }
}

// Initialize common form submissions
document.addEventListener('DOMContentLoaded', function() {
    handleFormSubmit('contactForm', 'Your message has been sent successfully!');
    
    // Admin sidebar toggle for mobile
    const adminSidebarToggle = document.createElement('div');
    adminSidebarToggle.className = 'admin-sidebar-toggle';
    adminSidebarToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('.admin-header').appendChild(adminSidebarToggle);
    
    adminSidebarToggle.addEventListener('click', function() {
        document.querySelector('.admin-sidebar').classList.toggle('show');
    });
});