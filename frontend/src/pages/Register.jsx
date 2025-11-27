import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('STUDENT');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', { username, password, role });
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            console.error('Registration failed', error);
            alert('Registration failed! Username might be taken.');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-green-400 to-blue-500">
            <form onSubmit={handleRegister} className="p-8 bg-white rounded-xl shadow-2xl w-96 transform transition-all hover:scale-105">
                <h2 className="mb-6 text-3xl font-extrabold text-center text-gray-800">Create Account</h2>
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Username</label>
                    <input
                        type="text"
                        placeholder="Choose a username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Password</label>
                    <input
                        type="password"
                        placeholder="Choose a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                        <option value="STUDENT">Student</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                </div>
                <button type="submit" className="w-full py-3 text-white bg-gradient-to-r from-green-500 to-blue-500 rounded-lg hover:opacity-90 font-bold text-lg shadow-lg">
                    Register
                </button>
                <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600">Already have an account? <span onClick={() => navigate('/login')} className="text-blue-600 cursor-pointer hover:underline font-bold">Login here</span></p>
                </div>
            </form>
        </div>
    );
};

export default Register;
