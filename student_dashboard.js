document.addEventListener('DOMContentLoaded', function() {
    // Get student data from localStorage
    const studentData = JSON.parse(localStorage.getItem('studentData'));
    
    if (!studentData) {
        window.location.href = 'student.html';
        return;
    }

    // Populate profile data
    document.getElementById('studentNameHeader').textContent = studentData.Name;
    document.getElementById('studentName').textContent = studentData.Name;
    document.getElementById('studentRoll').textContent = studentData.RollNo;
    document.getElementById('studentBranch').textContent = studentData.Branch;
    document.getElementById('studentSem').textContent = studentData.Semester;
    document.getElementById('studentEmail').textContent = studentData.Email;
    document.getElementById('studentPhone').textContent = studentData.Phone;
    document.getElementById('studentCgpa').textContent = studentData.CGPA;
    document.getElementById('studentAttendance').textContent = studentData.Attendance + '%';

    // Load subjects (this is a simplified version)
    loadStudentSubjects(studentData.Branch, studentData.Semester);

    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('studentData');
        window.location.href = 'index.html';
    });
});

function loadStudentSubjects(branch, semester) {
    fetch('http://localhost:5000/api/subjects')
        .then(response => response.json())
        .then(subjects => {
            const tableBody = document.getElementById('subjectsTableBody');
            tableBody.innerHTML = '';
            
            const filteredSubjects = subjects.filter(subject => 
                subject.Branch === branch && subject.Semester == semester
            );
            
            filteredSubjects.forEach(subject => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${subject.SubjectCode}</td>
                    <td>${subject.SubjectName}</td>
                    <td>${subject.FacultyName}</td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error('Error loading subjects:', error);
        });
}