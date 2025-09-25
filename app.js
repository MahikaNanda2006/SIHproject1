// Splash screen -> Sign-in transition
window.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    const signIn = document.getElementById('sign-in-page');
});

// Handle login
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const userId = document.getElementById('userId').value.trim().toUpperCase();
    
    // Determine which page to redirect
    if (userId.startsWith("F")) {
        window.location.href = "farmer-dashboard.html";
    } else if (userId.startsWith("C")) {
        window.location.href = "verification.html";
    } else if (userId.startsWith("P1")) {
        window.location.href = "verification.html";
    } else if (userId.startsWith("P2")) {
        window.location.href = "verification.html";
    } else if (userId.startsWith("P")) {
        window.location.href = "verification.html";
    } else if (userId.startsWith("S")) {
        window.location.href = "verification.html";
    } else {
        alert("Invalid User ID");
    }
});
