# 🚀 Quick Start Guide - Student Course Enrollment System

## ⚠️ Important: Install Node.js First!

Before you can run the frontend, you need to install Node.js:

1. **Download Node.js**: Visit https://nodejs.org/
2. **Install**: Download and install the LTS (Long Term Support) version
3. **Verify Installation**: Open a new terminal and run:
   ```bash
   node --version
   npm --version
   ```

## 📋 Step-by-Step Setup

### Step 1: Start MySQL Database

Ensure MySQL is running and create the database:

```sql
CREATE DATABASE student_enrollment_db;
```

### Step 2: Configure Backend

1. Open `backend/src/main/resources/application.properties`
2. Update MySQL credentials:
   ```properties
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```

### Step 3: Start Backend

Open a terminal in the backend directory:

```bash
cd "c:/Users/ziro_device/Desktop/student courese enrtroolment system/backend"
mvn spring-boot:run
```

Wait for the message: "Started StudentEnrollmentApplication"

### Step 4: Install Frontend Dependencies

Open a NEW terminal in the frontend directory:

```bash
cd "c:/Users/ziro_device/Desktop/student courese enrtroolment system/frontend"
npm install
```

This will install all required packages (React, Vite, Tailwind CSS, etc.)

### Step 5: Start Frontend

In the same frontend terminal:

```bash
npm run dev
```

The application will open at: http://localhost:5173

## 🎯 First Time Usage

### 1. Create Admin Account
- Click "Register"
- Fill in details
- Select "Admin" role
- Click "Create Account"

### 2. Create Lecturer Account
- Repeat registration with "Lecturer" role

### 3. Create Student Account
- Repeat registration with "Student" role

### 4. Test the System

**As Lecturer:**
1. Login with lecturer credentials
2. Go to "Manage Courses"
3. Click "Create Course"
4. Fill in course details
5. Submit

**As Student:**
1. Login with student credentials
2. Go to "Courses"
3. Click "Enroll Now" on a course
4. View "My Courses" to see enrollment

**As Admin:**
1. Login with admin credentials
2. View all courses
3. Delete any course if needed

## 🔧 Troubleshooting

### Backend Won't Start
- Check if MySQL is running
- Verify database credentials
- Ensure port 8080 is not in use

### Frontend Won't Start
- Make sure Node.js is installed
- Run `npm install` first
- Check if backend is running on port 8080

### Can't Login
- Ensure backend is running
- Check browser console for errors
- Verify you registered successfully

### Courses Not Showing
- Check backend console for errors
- Verify database connection
- Ensure you're logged in

## 📱 Application URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **Database**: localhost:3306/student_enrollment_db

## 🎨 Features to Try

✅ Register multiple users with different roles
✅ Create courses as a lecturer
✅ Enroll in courses as a student
✅ View enrolled students as a lecturer
✅ Delete courses as admin
✅ Search for courses
✅ Check course capacity limits

## 💡 Tips

- Keep both backend and frontend terminals open
- Use different browsers/incognito for testing multiple users
- Check browser DevTools (F12) for debugging
- Backend logs show in the backend terminal
- Frontend errors show in browser console

## 🆘 Need Help?

If you encounter issues:
1. Check both terminal windows for error messages
2. Verify all prerequisites are installed
3. Ensure all services are running
4. Check the README.md for detailed documentation

---

**Enjoy your full-stack Student Course Enrollment System! 🎓**
