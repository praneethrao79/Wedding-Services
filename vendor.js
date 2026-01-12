// Vendor Tab Switching
function showVendorTab(tabName) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Vendor Login
document.getElementById('vendorLoginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('vendorEmail').value;
    const password = document.getElementById('vendorPassword').value;
    
    const vendorData = JSON.parse(localStorage.getItem('vendorData'));
    
    if (vendorData && vendorData.email === email && vendorData.password === password) {
        localStorage.setItem('vendorLoggedIn', 'true');
        localStorage.setItem('currentVendor', JSON.stringify(vendorData));
        showVendorDashboard(vendorData);
    } else {
        alert('Invalid credentials! Please register first.');
    }
});

// Vendor Registration
document.getElementById('vendorRegisterForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const password = document.getElementById('vendorRegPassword').value;
    const confirmPassword = document.getElementById('vendorConfirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    const selectedLocations = Array.from(document.querySelectorAll('input[name="vendorLocation"]:checked'))
        .map(cb => cb.value);
    
    const vendorData = {
        businessName: document.getElementById('businessName').value,
        serviceType: document.getElementById('serviceType').value,
        firstName: document.getElementById('vendorFirstName').value,
        lastName: document.getElementById('vendorLastName').value,
        email: document.getElementById('vendorRegEmail').value,
        phone: document.getElementById('vendorPhone').value,
        locations: selectedLocations,
        experience: document.getElementById('experience').value,
        pricing: document.getElementById('pricing').value,
        description: document.getElementById('description').value,
        portfolio: document.getElementById('portfolio').value,
        password: password,
        registrationDate: new Date().toLocaleDateString()
    };
    
    localStorage.setItem('vendorData', JSON.stringify(vendorData));
    localStorage.setItem('vendorLoggedIn', 'true');
    localStorage.setItem('currentVendor', JSON.stringify(vendorData));
    
    alert('Registration successful! Your profile will be reviewed by our team.');
    showVendorDashboard(vendorData);
});

// Show Vendor Dashboard
function showVendorDashboard(vendorData) {
    document.querySelector('.auth-section').style.display = 'none';
    document.getElementById('vendorDashboard').style.display = 'block';
    document.getElementById('vendorBusinessName').textContent = vendorData.businessName;
    
    loadVendorBookings();
    renderAvailabilityCalendar();
}

// Check if vendor already logged in
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('vendorLoggedIn') === 'true') {
        const vendorData = JSON.parse(localStorage.getItem('currentVendor'));
        showVendorDashboard(vendorData);
    }
});

// Availability Management
document.getElementById('availabilityForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const date = document.getElementById('availableDate').value;
    const status = document.querySelector('input[name="availability"]:checked').value;
    
    let availability = JSON.parse(localStorage.getItem('vendorAvailability') || '{}');
    availability[date] = status;
    localStorage.setItem('vendorAvailability', JSON.stringify(availability));
    
    alert(`Date ${date} marked as ${status}`);
    renderAvailabilityCalendar();
    this.reset();
});

// Render Availability Calendar
function renderAvailabilityCalendar() {
    const calendar = document.getElementById('availabilityCalendar');
    const availability = JSON.parse(localStorage.getItem('vendorAvailability') || '{}');
    
    if (Object.keys(availability).length === 0) {
        calendar.innerHTML = '<p class="no-data">No dates blocked yet.</p>';
        return;
    }
    
    calendar.innerHTML = '<div class="availability-list">' +
        Object.entries(availability).map(([date, status]) => `
            <div class="availability-item">
                <span>${date}</span>
                <span class="status-badge status-${status}">${status}</span>
            </div>
        `).join('') +
        '</div>';
}

// Load Vendor Bookings
function loadVendorBookings() {
    const bookingsList = document.getElementById('vendorBookingsList');
    // Simulate booking requests (in real app, fetch from backend)
    const sampleBookings = [
        {
            id: 1,
            customerName: 'Rahul & Priya',
            service: 'Photography',
            date: '2025-12-15',
            location: 'Warangal',
            status: 'Pending'
        }
    ];
    
    if (sampleBookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-data">No booking requests yet.</p>';
        return;
    }
    
    bookingsList.innerHTML = sampleBookings.map(booking => `
        <div class="booking-item">
            <h4>Booking Request #${booking.id}</h4>
            <p><strong>Customer:</strong> ${booking.customerName}</p>
            <p><strong>Service:</strong> ${booking.service}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Location:</strong> ${booking.location}</p>
            <span class="booking-status status-${booking.status.toLowerCase()}">${booking.status}</span>
            <div style="margin-top: 1rem;">
                <button class="btn btn-success" style="padding: 0.5rem 1rem; margin-right: 0.5rem;">Accept</button>
                <button class="btn-logout" style="padding: 0.5rem 1rem;">Decline</button>
            </div>
        </div>
    `).join('');
}

// Profile Update
document.getElementById('vendorProfileForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const vendorData = JSON.parse(localStorage.getItem('currentVendor'));
    const updatedPricing = document.getElementById('updatePricing').value;
    const updatedDescription = document.getElementById('updateDescription').value;
    
    if (updatedPricing) vendorData.pricing = updatedPricing;
    if (updatedDescription) vendorData.description = updatedDescription;
    
    localStorage.setItem('currentVendor', JSON.stringify(vendorData));
    localStorage.setItem('vendorData', JSON.stringify(vendorData));
    
    alert('Profile updated successfully!');
    this.reset();
});

// Vendor Logout
function vendorLogout() {
    localStorage.removeItem('vendorLoggedIn');
    localStorage.removeItem('currentVendor');
    location.reload();
}
