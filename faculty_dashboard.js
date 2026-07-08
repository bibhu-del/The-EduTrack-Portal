document.addEventListener('DOMContentLoaded', function() {
    const facultyData = JSON.parse(localStorage.getItem('facultyData'));
    
    if (!facultyData) {
        window.location.href = 'faculty.html';
        return;
    }

    // Populate profile data
    document.getElementById('facultyNameHeader').textContent = facultyData.FacultyName;
    document.getElementById('facultyName').textContent = facultyData.FacultyName;
    document.getElementById('facultyId').textContent = facultyData.FacultyID;
    document.getElementById('facultyDept').textContent = facultyData.Department;
    document.getElementById('facultyDesignation').textContent = facultyData.Designation;
    document.getElementById('facultyEmail').textContent = facultyData.Email;
    document.getElementById('facultyPhone').textContent = facultyData.Phone;

    // Load faculty data
    loadFacultySubjects(facultyData.FacultyID);
    loadFacultyStudents(facultyData.FacultyID);

    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('facultyData');
        window.location.href = 'index.html';
    });
});

function loadFacultySubjects(facultyId) {
    fetch('http://localhost:5000/api/subjects')
        .then(response => response.json())
        .then(subjects => {
            const tableBody = document.getElementById('subjectsTableBody');
            tableBody.innerHTML = '';
            
            const facultySubjects = subjects.filter(subject => 
                subject.FacultyID === facultyId
            );
            
            document.getElementById('totalSubjects').textContent = facultySubjects.length;
            
            facultySubjects.forEach(subject => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${subject.SubjectCode}</td>
                    <td>${subject.SubjectName}</td>
                    <td>${subject.Semester}</td>
                    <td>${subject.Branch}</td>
                `;
                tableBody.appendChild(row);
            });
        });
}

function loadFacultyStudents(facultyId) {
    fetch(`http://localhost:5000/api/faculty/${facultyId}/students`)
        .then(response => response.json())
        .then(students => {
            const tableBody = document.getElementById('studentsTableBody');
            tableBody.innerHTML = '';
            
            document.getElementById('totalStudents').textContent = students.length;
            
            students.forEach(student => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${student.RollNo}</td>
                    <td>${student.Name}</td>
                    <td>${student.Branch}</td>
                    <td>${student.Semester}</td>
                `;
                tableBody.appendChild(row);
            });
        });
}