// Simple tab function (kept for consistency if you add more tabs later)
function showAdminTab(tabName) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');

    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Hard-coded demo admin credential
const ADMIN_EMAIL = 'admin@weddingbliss.com';
const ADMIN_PASSWORD = 'admin123';

// Login handler
document.getElementById('adminLoginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value.trim();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminName', 'Super Admin');
        showAdminDashboard();
    } else {
        alert('Invalid admin credentials');
    }
});

// On load, if admin already logged in
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        showAdminDashboard();
    }
});

// Show dashboard and hide login
function showAdminDashboard() {
    const authSection = document.querySelector('.auth-section');
    const dashboard = document.getElementById('adminDashboard');

    if (authSection) authSection.style.display = 'none';
    if (dashboard) dashboard.style.display = 'block';

    const adminName = localStorage.getItem('adminName') || 'Super Admin';
    document.getElementById('adminName').textContent = adminName;

    loadAdminData();
}

// Load data from localStorage (shared with customer.js & vendor.js)
function loadAdminData() {
    // Customers (from customer.js registration)
    const customerData = JSON.parse(localStorage.getItem('customerData') || 'null');
    const customersTableBody = document.getElementById('customersTableBody');
    const customersEmpty = document.getElementById('customersEmpty');

    if (customerData) {
        customersEmpty.style.display = 'none';
        customersTableBody.innerHTML = `
            <tr>
                <td>${customerData.firstName} ${customerData.lastName}</td>
                <td>${customerData.email}</td>
                <td>${customerData.phone}</td>
                <td>${customerData.location || '-'}</td>
                <td>${customerData.weddingDate || '-'}</td>
            </tr>
        `;
        document.getElementById('statCustomers').textContent = '1';
    } else {
        customersEmpty.style.display = 'block';
        customersTableBody.innerHTML = '';
        document.getElementById('statCustomers').textContent = '0';
    }

    // Vendors (from vendor.js registration)
    const vendorData = JSON.parse(localStorage.getItem('vendorData') || 'null');
    const vendorsTableBody = document.getElementById('vendorsTableBody');
    const vendorsEmpty = document.getElementById('vendorsEmpty');

    if (vendorData) {
        vendorsEmpty.style.display = 'none';
        vendorsTableBody.innerHTML = `
            <tr>
                <td>${vendorData.businessName}</td>
                <td>${capitalize(vendorData.serviceType)}</td>
                <td>${(vendorData.locations || []).join(', ') || '-'}</td>
                <td>${vendorData.experience || 0} yrs</td>
                <td>₹${Number(vendorData.pricing || 0).toLocaleString()}</td>
            </tr>
        `;
        document.getElementById('statVendors').textContent = '1';
    } else {
        vendorsEmpty.style.display = 'block';
        vendorsTableBody.innerHTML = '';
        document.getElementById('statVendors').textContent = '0';
    }

    // Bookings (from customer.js)
    const bookings = JSON.parse(localStorage.getItem('customerBookings') || '[]');
    const bookingsTableBody = document.getElementById('bookingsTableBody');
    const bookingsEmpty = document.getElementById('bookingsEmpty');

    if (bookings.length > 0) {
        bookingsEmpty.style.display = 'none';
        let totalAdvance = 0;

        bookingsTableBody.innerHTML = bookings.map(b => {
            // Parse numbers from "₹xx" strings
            const advanceNum = Number(b.advanceAmount.replace(/[₹,]/g, '')) || 0;
            totalAdvance += advanceNum;

            const statusClass = b.status
                ? 'status-' + b.status.toLowerCase().replace(/\s+/g, '-')
                : 'status-pending';

            return `
                <tr>
                    <td>${b.id}</td>
                    <td>${b.date}</td>
                    <td>${b.customerName || (customerData ? customerData.firstName : 'Customer')}</td>
                    <td>${b.location}</td>
                    <td>${b.services.join(', ')}</td>
                    <td>${b.advanceAmount}</td>
                    <td>
                        <span class="status-badge ${statusClass}">
                            ${b.status}
                        </span>
                    </td>
                </tr>
            `;
        }).join('');

        document.getElementById('statBookings').textContent = bookings.length.toString();
        document.getElementById('statRevenue').textContent = '₹' + totalAdvance.toLocaleString();
    } else {
        bookingsEmpty.style.display = 'block';
        bookingsTableBody.innerHTML = '';
        document.getElementById('statBookings').textContent = '0';
        document.getElementById('statRevenue').textContent = '₹0';
    }
}

// Simple capitalize helper
function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Service settings form (front-end only)
document.getElementById('serviceSettingsForm')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const advancePercentage = document.getElementById('advancePercentage').value;
    const currency = document.getElementById('currency').value;

    localStorage.setItem('settingsAdvancePercentage', advancePercentage);
    localStorage.setItem('settingsCurrency', currency);

    alert('Settings saved (demo only). Connect to backend for real app.');
});

// Logout
function adminLogout() {
    localStorage.removeItem('adminLoggedIn');
    // Keep data, just remove admin session
    location.reload();
}
