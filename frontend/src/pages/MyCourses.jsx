import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { BookOpen, Calendar, GraduationCap } from 'lucide-react';

const MyCourses = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyCourses();
    }, []);

    const fetchMyCourses = async () => {
        try {
            const response = await api.get('/enroll/my-courses');
            setEnrollments(response.data);
        } catch (error) {
            toast.error('Failed to fetch your courses');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-slate-600 font-medium">Loading your courses...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="container mx-auto px-6 py-12">
                <div className="mb-12">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl shadow-2xl">
                            <GraduationCap className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="page-title">My Enrolled Courses</h1>
                            <p className="text-slate-600 text-lg">
                                You are enrolled in {enrollments.length} course{enrollments.length !== 1 ? 's' : ''}
                            </p>
                        </div>
                    </div>
                </div>

                {enrollments.length === 0 ? (
                    <div className="card p-12 text-center">
                        <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-600 mb-2">No enrollments yet</h3>
                        <p className="text-slate-500 mb-6">Start by browsing available courses</p>
                        <a href="/courses" className="btn btn-primary inline-block">
                            Browse Courses
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {enrollments.map((enrollment) => (
                            <div key={enrollment.id} className="card p-6 hover:scale-105 transition-transform duration-300">
                                <div className="flex items-start space-x-3 mb-4">
                                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl shadow-lg">
                                        <BookOpen className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">{enrollment.courseName}</h3>
                                        <p className="text-sm text-green-600 font-semibold">{enrollment.courseCode}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-2 text-sm text-slate-600 mb-4">
                                    <Calendar className="w-4 h-4" />
                                    <span>
                                        Enrolled: {new Date(enrollment.enrolledDate).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>

                                <div className="pt-4 border-t border-slate-200">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-700">Status</span>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                            Active
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCourses;
