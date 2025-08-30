import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as api from '../../api';
import { useAuth } from '../../hooks/useAuth';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    const from = location.state?.from?.pathname || "/";
    const message = location.state?.message;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Backend expects emailOrUsername, so we map email to that field
            const loginData = { emailOrUsername: formData.email, password: formData.password };
            const { data } = await api.login(loginData);
            login(data.token);
            // Store user data from backend response
            localStorage.setItem('user', JSON.stringify(data.user));
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Check credentials.');
        }
    };
    
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div className="container">
            <form className="comic-panel" style={{ maxWidth: 500, margin: 'auto' }} onSubmit={handleSubmit}>
                <div className="page-title"><h1>Login!</h1></div>
                {message && <p className="comic-panel" style={{ color: 'var(--comic-border)', background: '#d4edda' }}>{message}</p>}
                {error && <p className="comic-panel" style={{ color: 'var(--comic-primary)', background: '#ffcccb' }}>{error}</p>}
                <div className="form-group">
                    <label>Email</label>
                    <input className="comic-input" type="email" name="email" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input className="comic-input" type="password" name="password" onChange={handleChange} required />
                </div>
                <button className="comic-button primary" type="submit">Go!</button>
            </form>
        </div>
    );
};
export default Login;