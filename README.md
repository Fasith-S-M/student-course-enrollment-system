# Student Course Enrollment System

A modern, full-stack web application for managing student course enrollments with role-based access control.

## 🚀 Features

### For Students
- Browse available courses
- Enroll in courses (with capacity checking)
- View enrolled courses
- Track enrollment history

### For Lecturers
- Create new courses
- Manage course details
- View enrolled students
- Delete courses

### For Admins
- Full system access
- Delete any course
- Manage all users and courses

## 🛠️ Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.3**
- **Spring Security** (JWT Authentication)
- **Spring Data JPA**
- **MySQL Database**
- **Maven**

### Frontend
- **React 18**
- **Vite** (Build tool)
- **React Router** (Navigation)
- **Axios** (HTTP client)
- **Tailwind CSS** (Styling)
- **Lucide React** (Icons)
- **React Toastify** (Notifications)

## 📋 Prerequisites

Before running this application, ensure you have:

1. **Java Development Kit (JDK) 17 or higher**
2. **Node.js 18+ and npm**
3. **MySQL Server 8.0+**
4. **Maven 3.6+**

## 🔧 Installation & Setup

### 1. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE student_enrollment_db;
```

The application will automatically create tables on first run.

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Update `src/main/resources/application.properties` with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_enrollment_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Build and run the backend:

```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🎯 Usage

### First Time Setup

1. **Start the Backend**: Ensure MySQL is running and start the Spring Boot application
2. **Start the Frontend**: Run the Vite development server
3. **Access the Application**: Open `http://localhost:5173` in your browser

### Creating Accounts

1. Click **Register** on the home page
2. Fill in your details
3. Select your role (Student, Lecturer, or Admin)
4. Click **Create Account**
5. Login with your credentials

### Student Workflow

1. Login as a Student
2. Navigate to **Courses** to browse available courses
3. Click **Enroll Now** on any course
4. View your enrolled courses in **My Courses**

### Lecturer Workflow

1. Login as a Lecturer
2. Navigate to **Manage Courses**
3. Click **Create Course** to add a new course
4. Fill in course details (code, name, description, capacity)
5. View enrolled students by clicking **View Enrollments**

### Admin Workflow

1. Login as an Admin
2. Access all courses from the **Courses** page
3. Delete any course as needed

## 📁 Project Structure

```
student-course-enrollment-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/studentenrollment/
│   │   │   │   ├── controller/      # REST Controllers
│   │   │   │   ├── dto/              # Data Transfer Objects
│   │   │   │   ├── entity/           # JPA Entities
│   │   │   │   ├── repository/       # JPA Repositories
│   │   │   │   ├── security/         # Security Configuration
│   │   │   │   └── StudentEnrollmentApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── axios.js              # API client configuration
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── CourseCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx       # Authentication context
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── CourseList.jsx
    │   │   ├── MyCourses.jsx
    │   │   └── ManageCourses.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (Lecturer only)
- `DELETE /api/courses/{id}` - Delete course (Lecturer/Admin)

### Enrollment
- `POST /api/enroll/{courseId}` - Enroll in course (Student only)
- `GET /api/enroll/my-courses` - Get student's enrolled courses
- `GET /api/enroll/course/{courseId}` - Get course enrollments (Lecturer only)

## 🎨 Design Features

- **Modern UI/UX** with glassmorphism effects
- **Responsive Design** for all screen sizes
- **Smooth Animations** and transitions
- **Color-coded Roles** for easy identification
- **Toast Notifications** for user feedback
- **Loading States** for better UX

## 🔒 Security Features

- JWT-based authentication
- Password encryption with BCrypt
- Role-based access control (RBAC)
- Protected API endpoints
- Automatic token refresh
- CORS configuration

## 🐛 Troubleshooting

### Backend Issues

**Port 8080 already in use:**
```bash
# Change server.port in application.properties
server.port=8081
```

**Database connection failed:**
- Ensure MySQL is running
- Verify credentials in application.properties
- Check if database exists

### Frontend Issues

**Port 5173 already in use:**
```bash
# Vite will automatically use the next available port
# Or specify a different port in vite.config.js
```

**API calls failing:**
- Ensure backend is running on port 8080
- Check browser console for CORS errors
- Verify proxy configuration in vite.config.js

## 📝 License

This project is created for educational purposes.

## 👥 Contributors

- Full Stack Development Team

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Documentation
- Tailwind CSS
- Vite
