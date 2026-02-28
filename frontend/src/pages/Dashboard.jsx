import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, GraduationCap, Award, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
    const { user, hasRole } = useAuth();
    const navigate = useNavigate();

    const StatCard = ({ icon: Icon, title, value, color, onClick }) => (
        <div
            className={`card p-6 cursor-pointer transform hover:scale-105 transition-all duration-300 ${onClick ? 'hover:shadow-2xl' : ''}`}
            onClick={onClick}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-600 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-slate-800">{value}</p>
                </div>
                <div className={`bg-gradient-to-br ${color} p-4 rounded-2xl shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                </div>
            </div>
        </div>
    );

    const QuickAction = ({ icon: Icon, title, description, onClick, color }) => (
        <button
            onClick={onClick}
            className="card p-6 text-left hover:scale-105 transition-all duration-300 hover:shadow-2xl w-full"
        >
            <div className="flex items-start space-x-4">
                <div className={`bg-gradient-to-br ${color} p-3 rounded-xl shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
                    <p className="text-sm text-slate-600">{description}</p>
                </div>
            </div>
        </button>
    );

    return (
        <div className="min-h-screen">
            <div className="container mx-auto px-6 py-12">
                {/* Welcome Section */}
                <div className="mb-12">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-4 rounded-2xl shadow-2xl animate-float">
                            <Award className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-slate-800">
                                Welcome back, <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">{user?.username}</span>!
                            </h1>
                            <p className="text-slate-600 text-lg mt-1">
                                Role: <span className="font-semibold text-primary-600">{user?.roles?.[0]}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Student Dashboard */}
                {hasRole('STUDENT') && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <StatCard
                                icon={BookOpen}
                                title="Available Courses"
                                value="View All"
                                color="from-blue-500 to-blue-600"
                                onClick={() => navigate('/courses')}
                            />
                            <StatCard
                                icon={GraduationCap}
                                title="My Enrollments"
                                value="View"
                                color="from-green-500 to-green-600"
                                onClick={() => navigate('/my-courses')}
                            />
                            <StatCard
                                icon={TrendingUp}
                                title="Progress"
                                value="Active"
                                color="from-purple-500 to-purple-600"
                            />
                        </div>

                        <div className="mb-8">
                            <h2 className="section-title">Quick Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <QuickAction
                                    icon={BookOpen}
                                    title="Browse Courses"
                                    description="Explore available courses and enroll"
                                    onClick={() => navigate('/courses')}
                                    color="from-primary-500 to-indigo-600"
                                />
                                <QuickAction
                                    icon={Calendar}
                                    title="My Courses"
                                    description="View your enrolled courses"
                                    onClick={() => navigate('/my-courses')}
                                    color="from-green-500 to-emerald-600"
                                />
                            </div>
                        </div>
                    </>
                )}

                {/* Lecturer Dashboard */}
                {hasRole('LECTURER') && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <StatCard
                                icon={BookOpen}
                                title="My Courses"
                                value="Manage"
                                color="from-blue-500 to-blue-600"
                                onClick={() => navigate('/manage-courses')}
                            />
                            <StatCard
                                icon={Users}
                                title="Total Students"
                                value="View"
                                color="from-green-500 to-green-600"
                            />
                            <StatCard
                                icon={TrendingUp}
                                title="Active Courses"
                                value="Track"
                                color="from-purple-500 to-purple-600"
                            />
                        </div>

                        <div className="mb-8">
                            <h2 className="section-title">Quick Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <QuickAction
                                    icon={BookOpen}
                                    title="Create New Course"
                                    description="Add a new course to the system"
                                    onClick={() => navigate('/manage-courses')}
                                    color="from-primary-500 to-indigo-600"
                                />
                                <QuickAction
                                    icon={Users}
                                    title="Manage Courses"
                                    description="View and manage your courses"
                                    onClick={() => navigate('/manage-courses')}
                                    color="from-green-500 to-emerald-600"
                                />
                            </div>
                        </div>
                    </>
                )}

                {/* Admin Dashboard */}
                {hasRole('ADMIN') && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                            <StatCard
                                icon={BookOpen}
                                title="All Courses"
                                value="Manage"
                                color="from-blue-500 to-blue-600"
                                onClick={() => navigate('/courses')}
                            />
                            <StatCard
                                icon={Users}
                                title="Total Users"
                                value="View"
                                color="from-green-500 to-green-600"
                            />
                            <StatCard
                                icon={GraduationCap}
                                title="Enrollments"
                                value="Track"
                                color="from-purple-500 to-purple-600"
                            />
                            <StatCard
                                icon={TrendingUp}
                                title="Analytics"
                                value="View"
                                color="from-orange-500 to-orange-600"
                            />
                        </div>

                        <div className="mb-8">
                            <h2 className="section-title">Admin Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <QuickAction
                                    icon={BookOpen}
                                    title="Manage All Courses"
                                    description="View and manage all courses in the system"
                                    onClick={() => navigate('/courses')}
                                    color="from-primary-500 to-indigo-600"
                                />
                                <QuickAction
                                    icon={Users}
                                    title="User Management"
                                    description="Manage students, lecturers, and admins"
                                    onClick={() => { }}
                                    color="from-green-500 to-emerald-600"
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
