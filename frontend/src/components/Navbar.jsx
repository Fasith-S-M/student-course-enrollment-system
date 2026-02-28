import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, BookOpen, User, LayoutDashboard, GraduationCap } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-2 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                            <GraduationCap className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                            Course Enrollment
                        </span>
                    </Link>

                    <div className="flex items-center space-x-6">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-primary-50 transition-all duration-200 group"
                                >
                                    <LayoutDashboard className="w-5 h-5 text-primary-600 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium text-slate-700">Dashboard</span>
                                </Link>

                                <Link
                                    to="/courses"
                                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-primary-50 transition-all duration-200 group"
                                >
                                    <BookOpen className="w-5 h-5 text-primary-600 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium text-slate-700">Courses</span>
                                </Link>

                                <div className="flex items-center space-x-3 px-4 py-2 bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg">
                                    <User className="w-5 h-5 text-primary-600" />
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-sm text-slate-800">{user?.username}</span>
                                        <span className="text-xs text-primary-600 font-medium">
                                            {user?.roles?.[0]}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span className="font-medium">Logout</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-6 py-2 font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn btn-primary"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
