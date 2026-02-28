# 🏗️ System Architecture Overview

## 📊 Application Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:5173                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND                              │
│                      (Vite Dev Server)                           │
├─────────────────────────────────────────────────────────────────┤
│  Components:                                                     │
│  ├── Navbar (Navigation)                                        │
│  ├── CourseCard (Course Display)                                │
│  └── ProtectedRoute (Auth Guard)                                │
│                                                                  │
│  Pages:                                                          │
│  ├── Home (Landing)                                             │
│  ├── Login / Register (Auth)                                    │
│  ├── Dashboard (Role-based)                                     │
│  ├── CourseList (Browse)                                        │
│  ├── MyCourses (Student)                                        │
│  └── ManageCourses (Lecturer)                                   │
│                                                                  │
│  State Management:                                               │
│  └── AuthContext (User, Token, Roles)                           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Axios + JWT
                              │ /api/* → proxy
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   SPRING BOOT BACKEND                            │
│                   http://localhost:8080                          │
├─────────────────────────────────────────────────────────────────┤
│  Controllers:                                                    │
│  ├── AuthController (/api/auth)                                 │
│  │   ├── POST /login                                            │
│  │   └── POST /register                                         │
│  │                                                               │
│  ├── CourseController (/api/courses)                            │
│  │   ├── GET / (all courses)                                    │
│  │   ├── POST / (create - LECTURER)                             │
│  │   └── DELETE /{id} (delete - LECTURER/ADMIN)                 │
│  │                                                               │
│  └── EnrollmentController (/api/enroll)                         │
│      ├── POST /{courseId} (enroll - STUDENT)                    │
│      ├── GET /my-courses (student courses)                      │
│      └── GET /course/{courseId} (enrollments - LECTURER)        │
│                                                                  │
│  Security:                                                       │
│  ├── JWT Authentication Filter                                  │
│  ├── Role-based Authorization                                   │
│  └── Password Encryption (BCrypt)                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ JPA/Hibernate
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      MYSQL DATABASE                              │
│                 student_enrollment_db                            │
├─────────────────────────────────────────────────────────────────┤
│  Tables:                                                         │
│  ├── users (id, name, email, password, role)                    │
│  ├── courses (id, code, name, description, capacity, lecturer)  │
│  └── enrollments (id, student_id, course_id, enrolled_date)     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 User Flow by Role

### 👨‍🎓 STUDENT Flow
```
1. Register/Login
   ↓
2. View Dashboard
   ↓
3. Browse Courses (/courses)
   ↓
4. Search & Filter
   ↓
5. Click "Enroll Now"
   ↓
6. View "My Courses" (/my-courses)
   ↓
7. See Enrollment Date & Status
```

### 👨‍🏫 LECTURER Flow
```
1. Register/Login
   ↓
2. View Dashboard
   ↓
3. Go to "Manage Courses"
   ↓
4. Click "Create Course"
   ↓
5. Fill Course Details
   ↓
6. View Created Courses
   ↓
7. Click "View Enrollments"
   ↓
8. See Enrolled Students
```

### 👨‍💼 ADMIN Flow
```
1. Register/Login
   ↓
2. View Dashboard
   ↓
3. Browse All Courses
   ↓
4. Delete Any Course
   ↓
5. Manage System
```

---

## 🔐 Authentication Flow

```
┌──────────┐
│  User    │
│ Register │
└────┬─────┘
     │
     │ POST /api/auth/register
     │ {name, email, password, role}
     ▼
┌──────────────┐
│   Backend    │
│ Hash Password│
│ Save to DB   │
└────┬─────────┘
     │
     │ Success Message
     ▼
┌──────────┐
│  User    │
│  Login   │
└────┬─────┘
     │
     │ POST /api/auth/login
     │ {email, password}
     ▼
┌──────────────┐
│   Backend    │
│ Verify User  │
│Generate JWT  │
└────┬─────────┘
     │
     │ {token, user, roles}
     ▼
┌──────────────┐
│  Frontend    │
│ Store Token  │
│ (localStorage)│
└────┬─────────┘
     │
     │ All API Requests
     │ Header: Authorization: Bearer {token}
     ▼
┌──────────────┐
│   Backend    │
│ Verify Token │
│ Check Roles  │
│ Allow/Deny   │
└──────────────┘
```

---

## 📁 File Organization

### Frontend Structure
```
frontend/
├── public/              # Static assets
├── src/
│   ├── api/
│   │   └── axios.js     # HTTP client + interceptors
│   │
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── CourseCard.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/         # State management
│   │   └── AuthContext.jsx
│   │
│   ├── pages/           # Route pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CourseList.jsx
│   │   ├── MyCourses.jsx
│   │   └── ManageCourses.jsx
│   │
│   ├── App.jsx          # Router setup
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
│
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite config
└── tailwind.config.js   # Tailwind config
```

### Backend Structure
```
backend/
└── src/main/java/com/example/studentenrollment/
    ├── controller/      # REST endpoints
    │   ├── AuthController.java
    │   ├── CourseController.java
    │   └── EnrollmentController.java
    │
    ├── dto/             # Data transfer objects
    ├── entity/          # JPA entities
    ├── repository/      # Database access
    ├── security/        # JWT & Security config
    └── StudentEnrollmentApplication.java
```

---

## 🎯 Key Technologies Integration

```
┌─────────────────────────────────────────────────────────────┐
│                    TECHNOLOGY STACK                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Frontend Layer:                                             │
│  ┌────────────────────────────────────────────────┐         │
│  │ React 18 + Vite                                │         │
│  │ ├── React Router (Navigation)                  │         │
│  │ ├── Axios (HTTP Client)                        │         │
│  │ ├── Tailwind CSS (Styling)                     │         │
│  │ ├── Lucide React (Icons)                       │         │
│  │ └── React Toastify (Notifications)             │         │
│  └────────────────────────────────────────────────┘         │
│                         │                                    │
│                         │ REST API (JSON)                    │
│                         ▼                                    │
│  Backend Layer:                                              │
│  ┌────────────────────────────────────────────────┐         │
│  │ Spring Boot 3.2.3                              │         │
│  │ ├── Spring Security (JWT)                      │         │
│  │ ├── Spring Data JPA (ORM)                      │         │
│  │ ├── Spring Web (REST)                          │         │
│  │ └── JWT Library (Authentication)               │         │
│  └────────────────────────────────────────────────┘         │
│                         │                                    │
│                         │ JDBC                               │
│                         ▼                                    │
│  Database Layer:                                             │
│  ┌────────────────────────────────────────────────┐         │
│  │ MySQL 8.0+                                     │         │
│  │ └── student_enrollment_db                      │         │
│  └────────────────────────────────────────────────┘         │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture (Future)

```
Production Setup:

Frontend:
├── Build: npm run build
├── Output: dist/ folder
└── Deploy: Netlify / Vercel / AWS S3

Backend:
├── Build: mvn clean package
├── Output: JAR file
└── Deploy: AWS EC2 / Heroku / Railway

Database:
└── Deploy: AWS RDS / DigitalOcean / Managed MySQL
```

---

## 📊 Data Flow Example: Student Enrolls in Course

```
1. Student clicks "Enroll Now" button
   ↓
2. Frontend: onClick → handleEnroll(courseId)
   ↓
3. Axios POST /api/enroll/{courseId}
   Headers: Authorization: Bearer {JWT}
   ↓
4. Backend: JWT Filter validates token
   ↓
5. Backend: Check user role = STUDENT
   ↓
6. Backend: Check if already enrolled
   ↓
7. Backend: Check course capacity
   ↓
8. Backend: Create Enrollment entity
   ↓
9. Backend: Save to database
   ↓
10. Backend: Return success response
    ↓
11. Frontend: Show toast notification
    ↓
12. Frontend: Refresh course list
```

---

## 🎨 UI Component Hierarchy

```
App
├── Router
│   ├── Navbar (always visible when logged in)
│   │   ├── Logo
│   │   ├── Navigation Links
│   │   ├── User Badge
│   │   └── Logout Button
│   │
│   └── Routes
│       ├── Home
│       │   ├── Hero Section
│       │   ├── Features Grid
│       │   ├── Benefits List
│       │   └── CTA Section
│       │
│       ├── Login
│       │   └── Login Form
│       │
│       ├── Register
│       │   └── Registration Form
│       │
│       ├── Dashboard (Protected)
│       │   ├── Welcome Header
│       │   ├── Stat Cards
│       │   └── Quick Actions
│       │
│       ├── CourseList (Protected)
│       │   ├── Search Bar
│       │   └── Course Cards Grid
│       │       └── CourseCard Component
│       │
│       ├── MyCourses (Protected - Student)
│       │   └── Enrollment Cards Grid
│       │
│       └── ManageCourses (Protected - Lecturer)
│           ├── Create Course Form
│           └── Course Cards Grid
│               └── CourseCard + View Enrollments
│
└── ToastContainer (global notifications)
```

---

**This architecture provides a scalable, maintainable, and professional full-stack application! 🚀**
