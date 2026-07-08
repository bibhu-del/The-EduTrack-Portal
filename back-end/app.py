from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# CSV file path
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.dirname(current_dir)
CSV_FILE = os.path.join(project_root, 'data', 'college_data.csv')

print("🚀 Starting College Portal Backend...")
print(f"📁 CSV file path: {CSV_FILE}")
print(f"📁 File exists: {os.path.exists(CSV_FILE)}")

def load_data():
    """Load data from CSV file"""
    try:
        if os.path.exists(CSV_FILE):
            df = pd.read_csv(CSV_FILE)
            print(f"✅ Loaded {len(df)} records from CSV")
            return df
        else:
            print(f"❌ CSV file not found. Creating sample data...")
            return create_sample_data()
    except Exception as e:
        print(f"❌ Error loading CSV: {e}")
        return create_sample_data()

def create_sample_data():
    """Create sample data if CSV doesn't exist"""
    print("📝 Creating sample data...")
    
    sample_data = {
        'Type': ['student', 'student', 'faculty', 'admin'],
        'ID': ['1001', '1002', 'F001', 'A001'],
        'Name': ['John Doe', 'Jane Smith', 'Dr. Sharma', 'Admin User'],
        'Email': ['john@college.com', 'jane@college.com', 'sharma@college.com', 'admin@college.com'],
        'Phone': ['1234567890', '1234567891', '9876543210', '9999999999'],
        'Branch': ['CSE', 'CSE', '', ''],
        'Semester': [5, 5, '', ''],
        'CGPA': [8.5, 8.2, '', ''],
        'Attendance': [85, 88, '', ''],
        'Department': ['', '', 'CSE', ''],
        'Designation': ['', '', 'Professor', ''],
        'Password': ['password123', 'password123', 'faculty123', 'admin123']
    }
    
    df = pd.DataFrame(sample_data)
    
    # Save sample data
    try:
        os.makedirs(os.path.dirname(CSV_FILE), exist_ok=True)
        df.to_csv(CSV_FILE, index=False)
        print(f"💾 Sample data saved to: {CSV_FILE}")
    except Exception as e:
        print(f"⚠️ Could not save sample data: {e}")
    
    return df

# ========== ALL ROUTES ==========

@app.route('/')
def home():
    return """
    <h1>🎉 College Portal Backend is RUNNING!</h1>
    <p><strong>Status: ✅ SERVER ACTIVE</strong></p>
    <h3>Available API Endpoints:</h3>
    <ul>
        <li><a href="/api/test">/api/test</a> - Test API</li>
        <li><a href="/api/students">/api/students</a> - Get all students</li>
        <li><a href="/api/faculty">/api/faculty</a> - Get all faculty</li>
        <li><a href="/api/admin">/api/admin</a> - Get admin data</li>
        <li><a href="/api/all-data">/api/all-data</a> - Get all data</li>
    </ul>
    <p><em>Use POST methods for login endpoints</em></p>
    """

@app.route('/api/test')
def test():
    return jsonify({
        'status': 'success',
        'message': '✅ Backend API is working!',
        'endpoints': [
            'GET  /',
            'GET  /api/test',
            'GET  /api/students', 
            'GET  /api/faculty',
            'GET  /api/admin',
            'GET  /api/all-data',
            'POST /api/login/student',
            'POST /api/login/faculty', 
            'POST /api/login/admin'
        ]
    })

@app.route('/api/students')
def get_students():
    """Get all students"""
    try:
        df = load_data()
        students = df[df['Type'] == 'student'].to_dict('records')
        # Remove passwords
        for student in students:
            if 'Password' in student:
                student.pop('Password')
        return jsonify({
            'status': 'success',
            'count': len(students),
            'students': students
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/faculty')
def get_faculty():
    """Get all faculty"""
    try:
        df = load_data()
        faculty = df[df['Type'] == 'faculty'].to_dict('records')
        # Remove passwords
        for faculty_member in faculty:
            if 'Password' in faculty_member:
                faculty_member.pop('Password')
        return jsonify({
            'status': 'success', 
            'count': len(faculty),
            'faculty': faculty
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin')
def get_admin():
    """Get admin data"""
    try:
        df = load_data()
        admin = df[df['Type'] == 'admin'].to_dict('records')
        # Remove passwords
        for admin_member in admin:
            if 'Password' in admin_member:
                admin_member.pop('Password')
        return jsonify({
            'status': 'success',
            'count': len(admin),
            'admin': admin
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/all-data')
def get_all_data():
    """Get all data (without passwords)"""
    try:
        df = load_data()
        all_data = df.to_dict('records')
        # Remove passwords
        for record in all_data:
            if 'Password' in record:
                record.pop('Password')
        return jsonify({
            'status': 'success',
            'total_records': len(all_data),
            'data': all_data
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ========== LOGIN ROUTES ==========

@app.route('/api/login/student', methods=['POST'])
def student_login():
    """Student login"""
    try:
        data = request.json
        roll_no = str(data.get('rollNo', ''))
        password = data.get('password', '')
        
        print(f"🎓 Student login attempt - Roll: {roll_no}")
        
        df = load_data()
        student_data = df[(df['Type'] == 'student') & (df['ID'] == roll_no)]
        
        if not student_data.empty and student_data.iloc[0]['Password'] == password:
            student_info = student_data.iloc[0].to_dict()
            student_info.pop('Password', None)
            return jsonify({
                'success': True, 
                'message': 'Login successful!',
                'student': student_info
            })
        
        return jsonify({
            'success': False, 
            'message': 'Invalid Roll Number or password'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'})

@app.route('/api/login/faculty', methods=['POST'])
def faculty_login():
    """Faculty login"""
    try:
        data = request.json
        faculty_id = data.get('facultyId', '')
        password = data.get('password', '')
        
        print(f"👨‍🏫 Faculty login attempt: {faculty_id}")
        
        df = load_data()
        faculty_data = df[(df['Type'] == 'faculty') & (df['ID'] == faculty_id)]
        
        if not faculty_data.empty and faculty_data.iloc[0]['Password'] == password:
            faculty_info = faculty_data.iloc[0].to_dict()
            faculty_info.pop('Password', None)
            return jsonify({
                'success': True,
                'message': 'Login successful!', 
                'faculty': faculty_info
            })
        
        return jsonify({
            'success': False,
            'message': 'Invalid Faculty ID or password'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'})

@app.route('/api/login/admin', methods=['POST'])
def admin_login():
    """Admin login"""
    try:
        data = request.json
        admin_id = data.get('adminId', '')
        password = data.get('password', '')
        
        print(f"👨‍💼 Admin login attempt: {admin_id}")
        
        df = load_data()
        admin_data = df[(df['Type'] == 'admin') & (df['ID'] == admin_id)]
        
        if not admin_data.empty and admin_data.iloc[0]['Password'] == password:
            admin_info = admin_data.iloc[0].to_dict()
            admin_info.pop('Password', None)
            return jsonify({
                'success': True,
                'message': 'Login successful!',
                'admin': admin_info
            })
        
        return jsonify({
            'success': False,
            'message': 'Invalid Admin ID or password'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Server error: {str(e)}'})

# ========== ERROR HANDLER ==========

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'error': 'Not Found',
        'message': 'The requested URL was not found on the server.',
        'available_endpoints': [
            'GET  /',
            'GET  /api/test',
            'GET  /api/students',
            'GET  /api/faculty', 
            'GET  /api/admin',
            'GET  /api/all-data',
            'POST /api/login/student',
            'POST /api/login/faculty',
            'POST /api/login/admin'
        ]
    }), 404

if __name__ == '__main__':
    print("🌐 Server will run on: http://localhost:5000")
    print("📍 Available URLs:")
    print("   - http://localhost:5000/")
    print("   - http://localhost:5000/api/test")
    print("   - http://localhost:5000/api/students")
    print("   - http://localhost:5000/api/faculty")
    print("   - http://localhost:5000/api/admin")
    print("   - http://localhost:5000/api/all-data")
    print("🛑 Press Ctrl+C to stop the server")
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000, use_reloader=False)