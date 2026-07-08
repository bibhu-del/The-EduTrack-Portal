function login() {
    const facultyId = document.getElementById('roll').value;
    const password = document.getElementById('password').value;

    console.log("Faculty login attempt:", facultyId);

    fetch('http://localhost:5000/api/login/faculty', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            facultyId: facultyId,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Login response:", data);
        if (data.success) {
            localStorage.setItem('facultyData', JSON.stringify(data.faculty));
            window.location.href = 'faculty_dashboard.html';
        } else {
            document.getElementById('result').innerHTML = 
                '<p style="color: red; margin-top: 10px;">' + data.message + '</p>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 
            '<p style="color: red; margin-top: 10px;">Network error. Please try again.</p>';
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