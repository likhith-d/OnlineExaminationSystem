import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const ExamPage = () => {
    const { id } = useParams();
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchQuestions();
    }, [id]);

    const fetchQuestions = async () => {
        try {
            const response = await api.get(`/student/exams/${id}/questions`);
            setQuestions(response.data);
        } catch (error) {
            console.error('Error fetching questions', error);
        }
    };

    const handleOptionChange = (questionId, option) => {
        setAnswers({ ...answers, [questionId]: option });
    };

    const submitExam = async () => {
        try {
            const response = await api.post(`/student/exams/${id}/submit`, answers);
            setResult(response.data);
        } catch (error) {
            console.error('Error submitting exam', error);
        }
    };

    if (result) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
                <div className="p-10 bg-white rounded-2xl shadow-2xl text-center transform transition-all scale-105">
                    <h1 className="mb-4 text-4xl font-extrabold text-green-600">Exam Submitted!</h1>
                    <p className="text-2xl text-gray-700 mb-8">Your Score: <span className="font-bold text-green-600 text-4xl">{result.score}%</span></p>
                    <button
                        onClick={() => navigate('/student')}
                        className="px-8 py-3 text-white bg-blue-600 rounded-full hover:bg-blue-700 font-bold text-lg shadow-lg transition-transform hover:scale-105"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Exam Questions</h1>

                    <div className="space-y-8">
                        {questions.map((q, index) => (
                            <div key={q.id} className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                                <h2 className="mb-4 text-xl font-semibold text-gray-800 flex">
                                    <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm flex-shrink-0">{index + 1}</span>
                                    {q.content}
                                </h2>
                                <div className="space-y-3 ml-11">
                                    {['A', 'B', 'C', 'D'].map((option) => (
                                        <label key={option} className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${answers[q.id] === option ? 'bg-blue-100 border-blue-500 border' : 'bg-white border border-gray-200 hover:bg-gray-100'}`}>
                                            <input
                                                type="radio"
                                                name={`question-${q.id}`}
                                                value={option}
                                                checked={answers[q.id] === option}
                                                onChange={() => handleOptionChange(q.id, option)}
                                                className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="ml-3 text-gray-700 font-medium">{q[`option${option}`]}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex justify-end">
                        <button
                            onClick={submitExam}
                            className="px-8 py-4 text-white bg-green-600 rounded-lg hover:bg-green-700 font-bold text-lg shadow-lg transform transition hover:-translate-y-1"
                        >
                            Submit Exam
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamPage;
