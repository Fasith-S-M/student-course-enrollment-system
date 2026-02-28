# Frontend - Student Course Enrollment System

Modern React frontend built with Vite and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Backend running on http://localhost:8080

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Features

- **Modern UI** with Tailwind CSS and glassmorphism
- **Responsive Design** for all devices
- **Role-based Navigation** (Student, Lecturer, Admin)
- **JWT Authentication** with automatic token management
- **Toast Notifications** for user feedback
- **Protected Routes** based on user roles

## 🔧 Configuration

### API Proxy
The Vite dev server proxies API requests to the backend:
```javascript
// vite.config.js
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  }
}
```

### Tailwind CSS
Custom theme configuration in `tailwind.config.js`:
- Primary color palette
- Custom components (buttons, cards, inputs)
- Glassmorphism utilities
- Animations

## 📱 Pages

- **Home** - Landing page with features
- **Login** - User authentication
- **Register** - New user registration
- **Dashboard** - Role-based dashboard
- **Courses** - Browse all courses
- **My Courses** - Student's enrolled courses (Student only)
- **Manage Courses** - Create and manage courses (Lecturer only)

## 🔐 Authentication Flow

1. User logs in via `/login`
2. JWT token stored in localStorage
3. Token automatically added to API requests
4. Protected routes check authentication
5. Auto-redirect on 401 errors

## 🎯 User Roles

### Student
- Browse courses
- Enroll in courses
- View enrolled courses

### Lecturer
- Create courses
- View course enrollments
- Delete own courses

### Admin
- Full access to all features
- Delete any course

## 🛠️ Tech Stack

- React 18
- Vite
- React Router v6
- Axios
- Tailwind CSS
- Lucide React (icons)
- React Toastify

## 📝 Notes

- Ensure backend is running before starting frontend
- Default credentials can be created via registration
- All API calls are proxied through Vite dev server
