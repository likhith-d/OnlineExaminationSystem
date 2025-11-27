import React, { useEffect, useState } from 'react';
import api from '../api';

const AdminDashboard = () => {
    const [exams, setExams] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [timeLimit, setTimeLimit] = useState(0);

    // Question Management State
    const [selectedExam, setSelectedExam] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [newQuestion, setNewQuestion] = useState({
        content: '',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        correctOption: 'A'
    });

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await api.get('/admin/exams');
            setExams(response.data);
        } catch (error) {
            console.error('Error fetching exams', error);
        }
    };

    const createExam = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/exams', { title, description, timeLimitMinutes: timeLimit });
            fetchExams();
            setTitle('');
            setDescription('');
            setTimeLimit(0);
        } catch (error) {
            console.error('Error creating exam', error);
        }
    };

    const deleteExam = async (id) => {
        if (!window.confirm("Are you sure? This will delete the exam and all its questions.")) return;
        try {
            await api.delete(`/admin/exams/${id}`);
            fetchExams();
            if (selectedExam?.id === id) setSelectedExam(null);
        } catch (error) {
            console.error('Error deleting exam', error);
        }
    };

    // Question Functions
    const fetchQuestions = async (examId) => {
        try {
            const response = await api.get(`/admin/exams/${examId}/questions`);
            setQuestions(response.data);
        } catch (error) {
            console.error('Error fetching questions', error);
        }
    };

    const handleManageQuestions = (exam) => {
        setSelectedExam(exam);
        fetchQuestions(exam.id);
    };

    const addQuestion = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/admin/exams/${selectedExam.id}/questions`, newQuestion);
            fetchQuestions(selectedExam.id);
            setNewQuestion({
                content: '',
                optionA: '',
                optionB: '',
                optionC: '',
                optionD: '',
                correctOption: 'A'
            });
        } catch (error) {
            console.error('Error adding question', error);
        }
    };

    const deleteQuestion = async (questionId) => {
        if (!window.confirm("Delete this question?")) return;
        try {
            await api.delete(`/admin/questions/${questionId}`);
            fetchQuestions(selectedExam.id);
        } catch (error) {
            console.error('Error deleting question', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50">Logout</button>
                </div>

                {selectedExam ? (
                    // Question Management View
                    <div>
                        <button onClick={() => setSelectedExam(null)} className="mb-6 text-blue-600 hover:underline flex items-center">
                            ← Back to Exams
                        </button>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Manage Questions: {selectedExam.title}</h2>
                        <p className="text-gray-600 mb-8">{selectedExam.description}</p>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Add Question Form */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Add New Question</h3>
                                    <form onSubmit={addQuestion} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Question Text</label>
                                            <textarea
                                                value={newQuestion.content}
                                                onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                required
                                                placeholder="Enter question here..."
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            {['A', 'B', 'C', 'D'].map((opt) => (
                                                <div key={opt}>
                                                    <label className="block text-xs font-bold text-gray-500 mb-1">Option {opt}</label>
                                                    <input
                                                        type="text"
                                                        value={newQuestion[`option${opt}`]}
                                                        onChange={(e) => setNewQuestion({ ...newQuestion, [`option${opt}`]: e.target.value })}
                                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                        required
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Correct Option</label>
                                            <select
                                                value={newQuestion.correctOption}
                                                onChange={(e) => setNewQuestion({ ...newQuestion, correctOption: e.target.value })}
                                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                            >
                                                {['A', 'B', 'C', 'D'].map(opt => <option key={opt} value={opt}>Option {opt}</option>)}
                                            </select>
                                        </div>
                                        <button type="submit" className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-bold shadow-md">
                                            Add Question
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* Question List */}
                            <div className="lg:col-span-2 space-y-4">
                                {questions.map((q, index) => (
                                    <div key={q.id} className="bg-white p-6 rounded-xl shadow hover:shadow-md transition-shadow border-l-4 border-blue-500">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-lg font-semibold text-gray-800 mb-3 flex">
                                                <span className="bg-gray-100 text-gray-600 rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs flex-shrink-0">{index + 1}</span>
                                                {q.content}
                                            </h4>
                                            <button onClick={() => deleteQuestion(q.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                            {['A', 'B', 'C', 'D'].map(opt => (
                                                <div key={opt} className={`p-2 rounded ${q.correctOption === opt ? 'bg-green-100 text-green-800 font-bold' : 'bg-gray-50 text-gray-600'}`}>
                                                    <span className="font-bold mr-1">{opt}:</span> {q[`option${opt}`]}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                {questions.length === 0 && (
                                    <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-dashed">
                                        No questions added yet.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    // Exam List View
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Create Exam Form */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                                <h2 className="mb-6 text-xl font-bold text-gray-800 border-b pb-2">Create New Exam</h2>
                                <form onSubmit={createExam} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                        <input
                                            type="text"
                                            placeholder="e.g., Java Basics"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            placeholder="Brief description..."
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Time Limit (mins)</label>
                                        <input
                                            type="number"
                                            placeholder="e.g., 30"
                                            value={timeLimit}
                                            onChange={(e) => setTimeLimit(e.target.value)}
                                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="w-full py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 font-bold shadow-md transition-colors">
                                        Create Exam
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Exam List */}
                        <div className="lg:col-span-2">
                            <h2 className="mb-6 text-xl font-bold text-gray-800">Existing Exams</h2>
                            <div className="space-y-4">
                                {exams.map((exam) => (
                                    <div key={exam.id} className="flex items-center justify-between p-6 bg-white rounded-xl shadow hover:shadow-md transition-shadow">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800">{exam.title}</h3>
                                            <p className="text-gray-600 text-sm mb-2">{exam.description}</p>
                                            <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                                                ⏱ {exam.timeLimitMinutes} mins
                                            </span>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleManageQuestions(exam)}
                                                className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
                                            >
                                                Questions
                                            </button>
                                            <button
                                                onClick={() => deleteExam(exam.id)}
                                                className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors shadow-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {exams.length === 0 && (
                                    <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-dashed">
                                        No exams found. Create one to get started.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
