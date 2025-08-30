import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../../api';

const Signup = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.signup(formData);
            navigate('/login', { state: { message: 'Signup successful! Please log in.' } });
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed. Please try again.');
        }
    };
    
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div className="container">
            <form className="comic-panel" style={{ maxWidth: 500, margin: 'auto' }} onSubmit={handleSubmit}>
                <div className="page-title"><h1>Join The Team!</h1></div>
                {error && <p className="comic-panel" style={{ color: 'var(--comic-primary)', background: '#ffcccb' }}>{error}</p>}
                <div className="form-group">
                    <label>Username</label>
                    <input className="comic-input" type="text" name="username" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input className="comic-input" type="email" name="email" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input className="comic-input" type="password" name="password" onChange={handleChange} required />
                </div>
                <button className="comic-button primary" type="submit">Sign Up!</button>
            </form>
        </div>
    );
};
export default Signup;