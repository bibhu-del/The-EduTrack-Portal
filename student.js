function login() {
    const rollNo = document.getElementById('roll').value;
    const password = document.getElementById('password').value;

    fetch('http://localhost:5000/api/login/student', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            rollNo: rollNo,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Store student data in localStorage
            localStorage.setItem('studentData', JSON.stringify(data.student));
            // Redirect to dashboard
            window.location.href = 'student_dashboard.html';
        } else {
            document.getElementById('result').innerHTML = 
                '<p style="color: red;">Invalid credentials!</p>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 
            '<p style="color: red;">Login failed. Please try again.</p>';
    });
}