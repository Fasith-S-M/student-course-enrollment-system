import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import CourseCard from '../components/CourseCard';
import { BookOpen, Plus, X, Users } from 'lucide-react';

const ManageCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        courseCode: '',
        courseName: '',
        description: '',
        capacity: '',
    });

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (error) {
            toast.error('Failed to fetch courses');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post('/courses', {
                ...formData,
                capacity: parseInt(formData.capacity),
            });
            toast.success('Course created successfully!');
            setShowCreateForm(false);
            setFormData({
                courseCode: '',
                courseName: '',
                description: '',
                capacity: '',
            });
            fetchCourses();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create course');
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

    const handleViewEnrollments = async (courseId) => {
        try {
            const response = await api.get(`/enroll/course/${courseId}`);
            const enrollments = response.data;

            if (enrollments.length === 0) {
                toast.info('No students enrolled in this course yet');
            } else {
                const studentList = enrollments.map(e => e.studentName).join(', ');
                toast.success(`Enrolled students (${enrollments.length}): ${studentList}`, {
                    autoClose: 5000,
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to fetch enrollments');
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
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                            <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-4 rounded-2xl shadow-2xl">
                                <BookOpen className="w-10 h-10 text-white" />
                            </div>
                            <div>
                                <h1 className="page-title">Manage Courses</h1>
                                <p className="text-slate-600 text-lg">Create and manage your courses</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setShowCreateForm(!showCreateForm)}
                            className="btn btn-primary flex items-center space-x-2"
                        >
                            {showCreateForm ? (
                                <>
                                    <X className="w-5 h-5" />
                                    <span>Cancel</span>
                                </>
                            ) : (
                                <>
                                    <Plus className="w-5 h-5" />
                                    <span>Create Course</span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Create Course Form */}
                    {showCreateForm && (
                        <div className="card p-8 mb-8">
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Create New Course</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="label">Course Code</label>
                                        <input
                                            type="text"
                                            name="courseCode"
                                            value={formData.courseCode}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="CS101"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="label">Course Name</label>
                                        <input
                                            type="text"
                                            name="courseName"
                                            value={formData.courseName}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="Introduction to Computer Science"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="label">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="input-field"
                                        rows="4"
                                        placeholder="Course description..."
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="label">Capacity</label>
                                    <input
                                        type="number"
                                        name="capacity"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="30"
                                        min="1"
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary w-full">
                                    Create Course
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                {courses.length === 0 ? (
                    <div className="card p-12 text-center">
                        <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-600 mb-2">No courses yet</h3>
                        <p className="text-slate-500">Create your first course to get started</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div key={course.id} className="relative">
                                <CourseCard
                                    course={course}
                                    onDelete={handleDelete}
                                    showDeleteButton={true}
                                    enrollmentCount={0}
                                />
                                <button
                                    onClick={() => handleViewEnrollments(course.id)}
                                    className="mt-3 w-full btn btn-secondary flex items-center justify-center space-x-2"
                                >
                                    <Users className="w-4 h-4" />
                                    <span>View Enrollments</span>
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageCourses;
