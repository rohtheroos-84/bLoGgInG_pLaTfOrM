import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as api from '../../api';

const AdminDashboard = () => {
    const [pending, setPending] = useState([]);
    const location = useLocation();
    const message = location.state?.message;

    useEffect(() => {
        api.getPendingBlogs()
            .then(res => setPending(res.data.data))
            .catch(err => console.error("Failed to fetch pending blogs", err));
    }, []);

    return (
        <div className="container">
            <div className="page-title"><h1>Admin Dashboard</h1></div>
            
            {message && (
                <div className="comic-panel" style={{ 
                    color: 'var(--comic-border)', 
                    background: '#d4edda', 
                    border: '3px solid #28a745',
                    marginBottom: '2rem'
                }}>
                    <strong>✅ {message}</strong>
                </div>
            )}
            
            <div style={{marginBottom: '2rem'}}>
                <Link to="/admin/manage" className="comic-button primary" style={{marginRight: '1rem', display: 'inline-block'}}>Manage Published Blogs</Link>
                <Link to="/admin/users" className="comic-button primary" style={{display: 'inline-block'}}>View All Users</Link>
            </div>

            <div className="comic-panel">
                <h2>Pending Submissions</h2>
                {pending.length > 0 ? pending.map(blog => (
                    <div key={blog._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', padding: '1rem 0'}}>
                                                    <div>
                                <strong>{blog.title}</strong> by {blog.authorId?.username || 'Unknown Author'}
                            </div>
                        <Link to={`/admin/review/${blog._id}`} className="comic-button">Review</Link>
                    </div>
                )) : <p>No pending blogs to review. All clear!</p>}
            </div>
        </div>
    );
};
export default AdminDashboard;