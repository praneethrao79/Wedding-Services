// Tab Switching
function showTab(tabName) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Login Form Handler
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login (replace with actual API call)
    const userData = JSON.parse(localStorage.getItem('customerData'));
    
    if (userData && userData.email === email && userData.password === password) {
        localStorage.setItem('customerLoggedIn', 'true');
        localStorage.setItem('currentCustomer', JSON.stringify(userData));
        showDashboard(userData);
    } else {
        alert('Invalid credentials! For demo, please register first.');
    }
});

// Registration Form Handler
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    const customerData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('regEmail').value,
        phone: document.getElementById('phone').value,
        weddingDate: document.getElementById('weddingDate').value,
        location: document.getElementById('location').value,
        password: password
    };
    
    localStorage.setItem('customerData', JSON.stringify(customerData));
    localStorage.setItem('customerLoggedIn', 'true');
    localStorage.setItem('currentCustomer', JSON.stringify(customerData));
    
    alert('Registration successful!');
    showDashboard(customerData);
});

// Show Dashboard
function showDashboard(userData) {
    document.querySelector('.auth-section').style.display = 'none';
    document.getElementById('customerDashboard').style.display = 'block';
    document.getElementById('customerName').textContent = userData.firstName;
    
    loadBookings();
}

// Check if already logged in
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('customerLoggedIn') === 'true') {
        const userData = JSON.parse(localStorage.getItem('currentCustomer'));
        showDashboard(userData);
    }
});

// Price Calculation
const serviceCheckboxes = document.querySelectorAll('input[name="service"]');
serviceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', calculateTotal);
});

function calculateTotal() {
    let total = 0;
    const checkedBoxes = document.querySelectorAll('input[name="service"]:checked');
    
    checkedBoxes.forEach(checkbox => {
        total += parseInt(checkbox.dataset.price);
    });
    
    const advance = Math.round(total * 0.2);
    const remaining = total - advance;
    
    document.getElementById('totalAmount').textContent = `₹${total.toLocaleString()}`;
    document.getElementById('advanceAmount').textContent = `₹${advance.toLocaleString()}`;
    document.getElementById('remainingAmount').textContent = `₹${remaining.toLocaleString()}`;
}

// Check Availability
function checkAvailability() {
    const selectedDate = document.getElementById('bookingDate').value;
    const selectedServices = Array.from(document.querySelectorAll('input[name="service"]:checked'));
    
    if (!selectedDate || selectedServices.length === 0) {
        alert('Please select services and date!');
        return;
    }
    
    // Simulate availability check (replace with actual API call)
    const isAvailable = Math.random() > 0.3; // 70% chance of availability
    
    if (isAvailable) {
        alert('✓ Services available on selected date! Proceed to payment.');
        document.getElementById('proceedPayment').style.display = 'block';
    } else {
        alert('✗ Sorry, some services are not available on this date. Please choose another date.');
        document.getElementById('proceedPayment').style.display = 'none';
    }
}

// Booking Form Submission
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const selectedServices = Array.from(document.querySelectorAll('input[name="service"]:checked'))
        .map(cb => cb.value);
    
    const booking = {
        id: Date.now(),
        services: selectedServices,
        date: document.getElementById('bookingDate').value,
        location: document.getElementById('bookingLocation').value,
        guestCount: document.getElementById('guestCount').value,
        specialRequests: document.getElementById('specialRequests').value,
        totalAmount: document.getElementById('totalAmount').textContent,
        advanceAmount: document.getElementById('advanceAmount').textContent,
        status: 'Pending Payment',
        bookingDate: new Date().toLocaleDateString()
    };
    
    // Save booking
    let bookings = JSON.parse(localStorage.getItem('customerBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('customerBookings', JSON.stringify(bookings));
    
    // Simulate payment gateway (replace with actual payment integration)
    alert('Redirecting to payment gateway...\n\nAmount: ' + booking.advanceAmount + '\n\nThis is a demo. Payment integration needed.');
    
    // After "payment"
    setTimeout(() => {
        booking.status = 'Confirmed';
        localStorage.setItem('customerBookings', JSON.stringify(bookings));
        alert('Payment successful! Booking confirmed.');
        loadBookings();
        this.reset();
        calculateTotal();
        document.getElementById('proceedPayment').style.display = 'none';
    }, 2000);
});

// Load Bookings
function loadBookings() {
    const bookingsList = document.getElementById('bookingsList');
    const bookings = JSON.parse(localStorage.getItem('customerBookings') || '[]');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-data">No bookings yet. Start by booking your first service!</p>';
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-item">
            <h4>Booking #${booking.id}</h4>
            <p><strong>Services:</strong> ${booking.services.join(', ')}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Location:</strong> ${booking.location}</p>
            <p><strong>Guests:</strong> ${booking.guestCount}</p>
            <p><strong>Total:</strong> ${booking.totalAmount}</p>
            <p><strong>Paid:</strong> ${booking.advanceAmount}</p>
            <span class="booking-status status-${booking.status.toLowerCase().replace(' ', '-')}">${booking.status}</span>
        </div>
    `).join('');
}

// Logout
function logout() {
    localStorage.removeItem('customerLoggedIn');
    localStorage.removeItem('currentCustomer');
    location.reload();
}
