import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Search } from 'lucide-react';

const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { hasRole } = useAuth();

    useEffect(() => {
        fetchCourses();
    }, []);

    useEffect(() => {
        const filtered = courses.filter(
            (course) =>
                course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredCourses(filtered);
    }, [searchTerm, courses]);

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
            setFilteredCourses(response.data);
        } catch (error) {
            toast.error('Failed to fetch courses');
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (courseId) => {
        try {
            await api.post(`/enroll/${courseId}`);
            toast.success('Successfully enrolled in course!');
            fetchCourses();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to enroll in course');
        }
    };

    const handleDelete = async (courseId) => {
        if (!window.confirm('Are you sure you want to delete this course?')) {
            return;
        }

        try {
            await api.delete(`/courses/${courseId}`);
            toast.success('Course deleted successfully!');
            fetchCourses();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete course');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-slate-600 font-medium">Loading courses...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="container mx-auto px-6 py-12">
                <div className="mb-12">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-4 rounded-2xl shadow-2xl">
                            <BookOpen className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="page-title">Available Courses</h1>
                            <p className="text-slate-600 text-lg">Browse and enroll in courses</p>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative max-w-2xl">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search courses by name, code, or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field pl-12"
                        />
                    </div>
                </div>

                {filteredCourses.length === 0 ? (
                    <div className="card p-12 text-center">
                        <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-600 mb-2">No courses found</h3>
                        <p className="text-slate-500">
                            {searchTerm ? 'Try adjusting your search terms' : 'No courses available at the moment'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCourses.map((course) => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                onEnroll={handleEnroll}
                                onDelete={handleDelete}
                                showEnrollButton={hasRole('STUDENT')}
                                showDeleteButton={hasRole('LECTURER') || hasRole('ADMIN')}
                                enrollmentCount={0}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseList;
