// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');

// Check for saved dark mode preference or default to false
const isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    if (darkModeToggle) darkModeToggle.checked = true;
}

// Add event listener for toggle
if (darkModeToggle) {
    darkModeToggle.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navLinks.classList.remove('active');
        }
    });
});

// Service Modal
const modal = document.getElementById('serviceModal');
const closeModal = document.querySelector('.close');

const serviceDetails = {
    photography: {
        title: 'Photography & Videography',
        icon: '📸',
        price: '₹25,000',
        description: 'Capture your special moments with our professional photography and videography services.',
        features: [
            'Pre-wedding photoshoot at scenic locations',
            'Full wedding day coverage (12 hours)',
            'Professional drone videography',
            'Candid and traditional photography',
            'Same-day photo slideshow',
            '500+ edited photos in digital format',
            'Cinematic wedding film (20-30 minutes)',
            'Photo album (40 pages)'
        ]
    },
    priests: {
        title: 'Priests & Religious Services',
        icon: '🕉️',
        price: '₹5,000',
        description: 'Experienced priests for traditional ceremonies across all religions.',
        features: [
            'Hindu, Christian, Muslim ceremonies',
            'Traditional Vedic wedding rituals',
            'Muhurtham time calculation',
            'Complete pooja materials provided',
            'Experienced in inter-caste marriages',
            'Multi-lingual priests available',
            'Pre-wedding blessing ceremonies',
            'Post-wedding rituals guidance'
        ]
    },
    decoration: {
        title: 'Decoration & Themes',
        icon: '🎨',
        price: '₹35,000',
        description: 'Transform your venue into a magical space with our creative decoration services.',
        features: [
            'Custom theme design consultation',
            'Fresh floral arrangements',
            'Stage decoration with backdrop',
            'Professional lighting setup',
            'Entry arch decoration',
            'Table centerpieces',
            'Aisle decoration',
            'Photo booth setup'
        ]
    },
    venue: {
        title: 'Convention Halls & Venues',
        icon: '🏛️',
        price: '₹50,000',
        description: 'Premium banquet halls perfect for your wedding celebration.',
        features: [
            'Capacity: 500-2000 guests',
            'Fully air-conditioned halls',
            'In-house catering kitchen',
            'Ample parking space',
            'VIP rooms for bride & groom',
            'Sound system included',
            'Generator backup',
            'Customizable seating arrangements'
        ]
    },
    makeup: {
        title: 'Makeup & Styling',
        icon: '💄',
        price: '₹15,000',
        description: 'Expert makeup artists to make you look stunning on your big day.',
        features: [
            'Bridal makeup (HD/Airbrush)',
            'Groom grooming services',
            'Pre-wedding makeup trial',
            'Hair styling & accessories',
            'Mehendi artists available',
            'Family makeup packages',
            'Touch-up services during event',
            'Premium branded cosmetics'
        ]
    },
    package: {
        title: 'Complete Wedding Package',
        icon: '⭐',
        price: '₹97,500',
        originalPrice: '₹1,30,000',
        description: 'Get everything you need for your perfect wedding with our all-inclusive package.',
        features: [
            'All services included (Photography, Priests, Decoration, Venue, Makeup)',
            'Save ₹32,500 (25% discount)',
            'Dedicated wedding coordinator',
            'Priority booking dates',
            'Complimentary pre-wedding shoot',
            'Wedding planning consultation',
            'Vendor coordination services',
            'Emergency backup arrangements'
        ]
    }
};

function openServiceModal(serviceType) {
    const service = serviceDetails[serviceType];
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="service-modal-content">
            <div class="service-modal-icon">${service.icon}</div>
            <h2>${service.title}</h2>
            <div class="service-modal-price">
                ${service.originalPrice ? `<span class="original-price">${service.originalPrice}</span>` : ''}
                <span class="current-price">${service.price}</span>
            </div>
            <p class="service-modal-description">${service.description}</p>
            <h3>What's Included:</h3>
            <ul class="service-modal-features">
                ${service.features.map(feature => `<li>✓ ${feature}</li>`).join('')}
            </ul>
            <a href="customer-login.html" class="btn btn-primary btn-full">Book This Service</a>
        </div>
    `;
    
    modal.style.display = 'block';
}

if (closeModal) {
    closeModal.onclick = function() {
        modal.style.display = 'none';
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .location-card, .step').forEach(el => {
    observer.observe(el);
});
