function login() {
    const adminId = document.getElementById('adminId').value;
    const password = document.getElementById('password').value;

    console.log("Admin login attempt:", adminId);

    fetch('http://localhost:5000/api/login/admin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            adminId: adminId,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Login response:", data);
        if (data.success) {
            console.log("Login successful! Storing admin data...");
            localStorage.setItem('adminData', JSON.stringify(data.admin));
            
            // DIRECT REDIRECT - Remove the checkDashboardExists() call
            console.log("Redirecting to admin dashboard...");
            window.location.href = 'admin_dashboard.html';
        } else {
            document.getElementById('result').innerHTML = 
                '<p style="color: red;">' + data.message + '</p>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 
            '<p style="color: red;">Network error. Please try again.</p>';
    });
}

// Add event listener for Enter key
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            login();
        }
    });
});