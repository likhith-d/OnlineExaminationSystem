import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const StudentDashboard = () => {
    const [exams, setExams] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await api.get('/student/exams');
            setExams(response.data);
        } catch (error) {
            console.error('Error fetching exams', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-800">Available Exams</h1>
                    <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} className="px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50">Logout</button>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {exams.map((exam) => (
                        <div key={exam.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl">
                            <div className="p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">{exam.title}</h2>
                                <p className="text-gray-600 mb-4 h-12 overflow-hidden">{exam.description}</p>
                                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                                    <span className="flex items-center">
                                        ⏱ {exam.timeLimitMinutes} mins
                                    </span>
                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Certification</span>
                                </div>
                                <button
                                    onClick={() => navigate(`/exam/${exam.id}`)}
                                    className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-colors"
                                >
                                    Start Exam
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
