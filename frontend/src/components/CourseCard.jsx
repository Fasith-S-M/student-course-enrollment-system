import { BookOpen, Users, Calendar, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CourseCard = ({ course, onEnroll, onDelete, showEnrollButton, showDeleteButton, enrollmentCount }) => {
    const { hasRole } = useAuth();

    return (
        <div className="card p-6 hover:scale-105 transition-transform duration-300">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-3 rounded-xl shadow-lg">
                        <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">{course.courseName}</h3>
                        <p className="text-sm text-primary-600 font-semibold">{course.courseCode}</p>
                    </div>
                </div>

                {showDeleteButton && (hasRole('LECTURER') || hasRole('ADMIN')) && (
                    <button
                        onClick={() => onDelete(course.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"
                        title="Delete Course"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                )}
            </div>

            <p className="text-slate-600 mb-4 line-clamp-2">{course.description}</p>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Users className="w-4 h-4" />
                    <span className="font-medium">
                        {enrollmentCount !== undefined ? enrollmentCount : '?'} / {course.capacity}
                    </span>
                </div>

                {course.lecturerName && (
                    <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary-600" />
                        <span className="font-medium text-slate-700">{course.lecturerName}</span>
                    </div>
                )}
            </div>

            {showEnrollButton && (
                <button
                    onClick={() => onEnroll(course.id)}
                    className="w-full btn btn-primary"
                    disabled={enrollmentCount >= course.capacity}
                >
                    {enrollmentCount >= course.capacity ? 'Course Full' : 'Enroll Now'}
                </button>
            )}
        </div>
    );
};

export default CourseCard;
