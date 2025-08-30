import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import * as api from '../../api';

const ProfilePage = () => {
    const { user } = useAuth();
    const [myBlogs, setMyBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyBlogs = async () => {
            try {
                setLoading(true);
                const response = await api.getMyBlogs();
                setMyBlogs(response.data.data);
            } catch (err) {
                console.error("Failed to fetch user's blogs", err);
                setError('Failed to load your blogs');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchMyBlogs();
        }
    }, [user]);

    const getStatusBadge = (status) => {
        const statusColors = {
            pending: 'status-pending',
            approved: 'status-approved',
            rejected: 'status-rejected',
            hidden: 'status-rejected'
        };
        return <span className={`status-tag ${statusColors[status] || 'status-pending'}`}>{status.toUpperCase()}</span>;
    };

    const getBlogStats = () => {
        const stats = {
            total: myBlogs.length,
            pending: myBlogs.filter(blog => blog.status === 'pending').length,
            approved: myBlogs.filter(blog => blog.status === 'approved').length,
            rejected: myBlogs.filter(blog => blog.status === 'rejected').length
        };
        return stats;
    };

    const stats = getBlogStats();

    if (!user) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Access Denied</h1>
                    <p>You need to be logged in to view your profile.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="page-title"><h1>My Profile</h1></div>
            
            {/* User Info Section */}
            <div className="comic-panel" style={{marginBottom: '2rem'}}>
                <h2>Account Information</h2>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1rem'}}>
                    <div style={{padding: '1rem', backgroundColor: '#f8f9fa', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <strong>Username:</strong> {user.username}
                    </div>
                    <div style={{padding: '1rem', backgroundColor: '#f8f9fa', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <strong>Email:</strong> {user.email}
                    </div>
                    <div style={{padding: '1rem', backgroundColor: '#f8f9fa', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <strong>Role:</strong> {user.isAdmin ? 'Administrator' : 'Regular User'}
                        {user.isAdmin && <span className="status-tag status-approved" style={{marginLeft: '10px'}}>ADMIN</span>}
                    </div>
                    <div style={{padding: '1rem', backgroundColor: '#f8f9fa', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <strong>Member Since:</strong> {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                    </div>
                </div>
            </div>

            {/* Blog Statistics */}
            <div className="comic-panel" style={{marginBottom: '2rem'}}>
                <h2>My Blog Statistics</h2>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem'}}>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#e3f2fd', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-secondary)'}}>{stats.total}</div>
                        <div>Total Blogs</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#fff3e0', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-accent)'}}>{stats.pending}</div>
                        <div>Pending</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#e8f5e8', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#28a745'}}>{stats.approved}</div>
                        <div>Approved</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#ffebee', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-primary)'}}>{stats.rejected}</div>
                        <div>Rejected</div>
                    </div>
                </div>
            </div>

            {/* Recent Blogs */}
            <div className="comic-panel">
                <h2>My Recent Blogs</h2>
                {loading ? (
                    <div style={{textAlign: 'center', padding: '2rem'}}>
                        <p>Loading your blogs...</p>
                    </div>
                ) : error ? (
                    <div style={{textAlign: 'center', padding: '2rem'}}>
                        <p style={{color: 'var(--comic-primary)'}}>{error}</p>
                    </div>
                ) : myBlogs.length > 0 ? (
                    <div style={{marginTop: '1rem'}}>
                        {myBlogs.slice(0, 5).map(blog => (
                            <div key={blog._id} style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center', 
                                borderBottom: '2px solid #eee', 
                                padding: '1rem 0',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}>
                                <div style={{flex: 1, minWidth: '200px'}}>
                                    <div style={{marginBottom: '0.5rem'}}>
                                        <strong>{blog.title}</strong>
                                    </div>
                                    <div style={{color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                                        Created: {new Date(blog.createdAt).toLocaleDateString()}
                                    </div>
                                    <div>
                                        {getStatusBadge(blog.status)}
                                    </div>
                                </div>
                                <div>
                                    <a 
                                        href={`/blogs/${blog._id}`} 
                                        className="comic-button"
                                        style={{minWidth: '100px'}}
                                    >
                                        View
                                    </a>
                                </div>
                            </div>
                        ))}
                        {myBlogs.length > 5 && (
                            <div style={{textAlign: 'center', marginTop: '1rem'}}>
                                <a href="/my-blogs" className="comic-button primary">
                                    View All My Blogs ({myBlogs.length} total)
                                </a>
                            </div>
                        )}
                    </div>
                ) : (
                    <div style={{textAlign: 'center', padding: '3rem'}}>
                        <p style={{fontSize: '1.2rem', color: '#666'}}>
                            You haven't written any blogs yet!
                        </p>
                        <a href="/create-blog" className="comic-button primary" style={{marginTop: '1rem', display: 'inline-block'}}>
                            Write Your First Blog!
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;
