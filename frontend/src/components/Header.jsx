import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Layout.css'; // We'll create this file next

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="comic-header">
            <div className="container header-container">
                <Link to="/" className="logo">!Zap!Zap!Zap!</Link>
                <nav>
                    {user ? (
                        <>
                            <Link to="/create-blog">New Post!</Link>
                            <Link to="/my-blogs">My Blogs</Link>
                            <Link to="/profile">Profile</Link>
                            {user.isAdmin && <Link to="/admin">Admin Panel</Link>}
                            <button onClick={handleLogout} className="logout-btn">Log Out!</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Sign Up!</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};
export default Header;