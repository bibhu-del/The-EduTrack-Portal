document.addEventListener('DOMContentLoaded', function() {
    // Get admin data from localStorage
    const adminData = JSON.parse(localStorage.getItem('adminData'));
    
    if (!adminData) {
        // Redirect to admin login if no admin data
        window.location.href = 'admin.html';
        return;
    }

    // Populate admin profile data
    document.getElementById('adminNameHeader').textContent = adminData.Name || adminData.AdminName;
    document.getElementById('adminName').textContent = adminData.Name || adminData.AdminName;
    document.getElementById('adminID').textContent = adminData.AdminID;
    document.getElementById('adminEmail').textContent = adminData.Email;
    document.getElementById('adminPhone').textContent = adminData.Phone;

    // Load all data
    loadAllData();

    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('adminData');
        window.location.href = 'index.html';
    });
});

function loadAllData() {
    // Load students data
    fetch('http://localhost:5000/api/students')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const students = data.students;
                const tableBody = document.getElementById('studentsTableBody');
                tableBody.innerHTML = '';
                
                document.getElementById('totalStudents').textContent = students.length;
                
                students.forEach(student => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${student.ID || student.RollNo}</td>
                        <td>${student.Name}</td>
                        <td>${student.Branch || '-'}</td>
                        <td>${student.Semester || '-'}</td>
                        <td>${student.CGPA || '-'}</td>
                    `;
                    tableBody.appendChild(row);
                });
            }
        })
        .catch(error => {
            console.error('Error loading students:', error);
        });

    // Load faculty data
    fetch('http://localhost:5000/api/faculty')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const faculty = data.faculty;
                const tableBody = document.getElementById('facultyTableBody');
                tableBody.innerHTML = '';
                
                document.getElementById('totalFaculty').textContent = faculty.length;
                
                faculty.forEach(member => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${member.ID || member.FacultyID}</td>
                        <td>${member.Name || member.FacultyName}</td>
                        <td>${member.Department || '-'}</td>
                        <td>${member.Designation || '-'}</td>
                    `;
                    tableBody.appendChild(row);
                });
            }
        })
        .catch(error => {
            console.error('Error loading faculty:', error);
        });

    // Load additional data for stats
    fetch('http://localhost:5000/api/all-data')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const allData = data.data;
                
                // Count unique branches from students
                const branches = new Set();
                allData.forEach(item => {
                    if (item.Branch && item.Branch.trim() !== '') {
                        branches.add(item.Branch);
                    }
                });
                
                document.getElementById('totalBranches').textContent = branches.size;
                
                // Count subjects (you might need to add this to your API)
                // For now, we'll set a default value
                document.getElementById('totalSubjects').textContent = '4';
            }
        })
        .catch(error => {
            console.error('Error loading all data:', error);
        });
}