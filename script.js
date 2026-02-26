// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, errorId, message) {
    input.classList.add('error');
    document.getElementById(errorId).textContent = message;
}

function clearError(input, errorId) {
    input.classList.remove('error');
    document.getElementById(errorId).textContent = '';
}

function validateField(input, errorId, validationFn, errorMessage) {
    if (!input.value.trim()) {
        showError(input, errorId, 'This field is required');
        return false;
    }
    if (validationFn && !validationFn(input.value)) {
        showError(input, errorId, errorMessage);
        return false;
    }
    clearError(input, errorId);
    return true;
}

// Real-time validation
nameInput.addEventListener('blur', () => validateField(nameInput, 'nameError'));
emailInput.addEventListener('blur', () => validateField(emailInput, 'emailError', validateEmail, 'Please enter a valid email address'));
subjectInput.addEventListener('blur', () => validateField(subjectInput, 'subjectError'));
messageInput.addEventListener('blur', () => validateField(messageInput, 'messageError'));

// Clear errors on input
[nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
        const errorId = input.id + 'Error';
        clearError(input.id === 'name' ? nameInput : input.id === 'email' ? emailInput : input.id === 'subject' ? subjectInput : messageInput, errorId);
    });
});

// Form Submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate all fields
    if (!validateField(nameInput, 'nameError')) isValid = false;
    if (!validateField(emailInput, 'emailError', validateEmail, 'Please enter a valid email address')) isValid = false;
    if (!validateField(subjectInput, 'subjectError')) isValid = false;
    if (!validateField(messageInput, 'messageError')) isValid = false;
    
    if (isValid) {
        // Show success message
        successMessage.classList.add('show');
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Add animation on scroll for elements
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

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add hover effect for project cards via JS (additional interactivity)
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Console message for portfolio
console.log('%c Welcome to Riya Mathur\'s Portfolio ', 'background: #6366f1; color: white; padding: 10px; font-size: 16px; border-radius: 5px;');
