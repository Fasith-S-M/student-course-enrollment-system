import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Award, ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: BookOpen,
            title: 'Browse Courses',
            description: 'Explore a wide variety of courses across different subjects',
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: Users,
            title: 'Expert Lecturers',
            description: 'Learn from experienced and qualified instructors',
            color: 'from-green-500 to-green-600',
        },
        {
            icon: Award,
            title: 'Track Progress',
            description: 'Monitor your enrollment and academic journey',
            color: 'from-purple-500 to-purple-600',
        },
    ];

    const benefits = [
        'Easy course enrollment process',
        'Real-time availability updates',
        'Secure authentication system',
        'Role-based access control',
        'Responsive and modern interface',
        'Comprehensive course management',
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-indigo-600 to-purple-700 opacity-10"></div>
                <div className="container mx-auto px-6 py-24 relative">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-3xl shadow-2xl mb-8 animate-float">
                            <GraduationCap className="w-12 h-12 text-white" />
                        </div>

                        <h1 className="text-6xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-primary-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Student Course
                            </span>
                            <br />
                            <span className="text-slate-800">Enrollment System</span>
                        </h1>

                        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                            A modern, efficient platform for managing course enrollments.
                            Join thousands of students in their learning journey.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/register" className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2">
                                <span>Get Started</span>
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/login" className="btn btn-secondary text-lg px-8 py-4">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-800 mb-4">
                            Why Choose Our Platform?
                        </h2>
                        <p className="text-xl text-slate-600">
                            Everything you need for seamless course management
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="card p-8 text-center hover:scale-105 transition-all duration-300"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl shadow-lg mb-6`}>
                                    <feature.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-gradient-to-br from-primary-50 to-indigo-50">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-slate-800 mb-4">
                                Platform Benefits
                            </h2>
                            <p className="text-xl text-slate-600">
                                Designed with students and educators in mind
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="flex items-center space-x-4 bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                                >
                                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 font-medium">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="card p-12 text-center max-w-3xl mx-auto gradient-bg">
                        <h2 className="text-4xl font-bold text-white mb-6">
                            Ready to Start Learning?
                        </h2>
                        <p className="text-xl text-white/90 mb-8">
                            Join our platform today and take control of your education
                        </p>
                        <Link
                            to="/register"
                            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary-600 rounded-lg font-bold text-lg hover:bg-slate-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                        >
                            <span>Create Free Account</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
