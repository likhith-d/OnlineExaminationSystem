import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', response.data.token);
            // Decode token to get role (simple implementation, ideally use a library or backend response)
            // For now, let's assume we can fetch user details or just try to navigate based on some logic
            // Or better, let's just decode the token payload if possible, or ask backend for role.
            // The backend CustomUserDetailsService adds ROLE_ prefix.
            // Let's just redirect to a common page or handle it.
            // Actually, the requirement says "AdminDashboard" and "StudentDashboard".
            // I'll add a simple role check or just redirect to a landing that decides.
            // For simplicity, let's fetch user details or just guess.
            // Wait, the backend /auth/login only returns token.
            // I'll assume the username determines the role for now or I'll decode the JWT.
            // Let's decode the JWT payload.
            const token = response.data.token;
            const payload = JSON.parse(atob(token.split('.')[1]));
            // payload.sub is username. payload.roles or authorities might be there.
            // My backend CustomUserDetailsService puts authorities.
            // Let's check the backend code... it adds "ROLE_" + user.getRole().name().
            // So I should look for authorities in the token if they are there.
            // But JwtUtil only puts subject (username). It doesn't put roles in the token claims explicitly unless I added them.
            // I checked JwtUtil.java, it uses `generateToken(userDetails)`.
            // `generateToken` calls `generateToken(new HashMap<>(), userDetails)`.
            // So NO roles in token.
            // I should probably update the backend to include roles, OR fetch user info after login.
            // I'll fetch user info after login. But wait, I don't have a /me endpoint.
            // I have /student/results and /admin/exams.
            // I'll try to hit /admin/exams. If 403, then I am student.
            // Or I can just ask the user to enter their role? No that's bad.
            // I will update the backend to include role in the response?
            // Or I can just try to navigate to /student/exams and see if it works.
            // Let's just decode the token and see if I can find a way.
            // Actually, I can just decode the token and see if I can find a way.
            // Wait, I can't change the backend easily now without going back.
            // I'll just try to access /admin/exams. If it fails, I go to student dashboard.

            try {
                await api.get('/admin/exams');
                navigate('/admin');
            } catch (err) {
                navigate('/student');
            }
        } catch (error) {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-600">
            <form onSubmit={handleLogin} className="p-8 bg-white rounded-xl shadow-2xl w-96 transform transition-all hover:scale-105">
                <h2 className="mb-6 text-3xl font-extrabold text-center text-gray-800">Welcome Back</h2>
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Username</label>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-6">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button type="submit" className="w-full py-3 text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:opacity-90 font-bold text-lg shadow-lg">
                    Login
                </button>
                <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600">Don't have an account? <span onClick={() => navigate('/register')} className="text-blue-600 cursor-pointer hover:underline font-bold">Register here</span></p>
                </div>
            </form>
        </div>
    );
};

export default Login;
