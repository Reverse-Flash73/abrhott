// Authentication Functions

// Check if user is logged in on page load
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    const currentPage = window.location.pathname;
    
    // Allow access to home and auth pages without login
    if (currentPage.includes('index.html') || currentPage.endsWith('/') || currentPage.includes('login.html') || currentPage.includes('signup.html') || currentPage.includes('fida.html')) {
        return;
    }
    
    // Require login for all other pages
    if (!user || !user.loggedIn) {
        window.location.href = 'pages/login.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    window.location.href = '../index.html';
}

// Run auth check on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
});

// Form submission handlers
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email && password) {
            localStorage.setItem('user', JSON.stringify({
                email: email,
                loggedIn: true
            }));
            window.location.href = 'dashboard.html';
        }
    });
}

// Display user email in header
window.addEventListener('DOMContentLoaded', function() {
    const userEmailElement = document.getElementById('userEmail');
    if (userEmailElement) {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
            userEmailElement.textContent = user.email || user.username || 'User';
        }
    }
});
