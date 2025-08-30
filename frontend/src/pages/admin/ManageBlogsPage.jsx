import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../../api';

const ManageBlogsPage = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchPublished = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await api.getPublishedBlogs();
            setBlogs(response.data.data);
        } catch (err) {
            console.error("Failed to fetch published blogs", err);
            setError('Failed to load published blogs');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPublished();
    }, []);

    const handleDelete = async (id, title) => {
        if (window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone!`)) {
            try {
                await api.deleteBlog(id);
                // Refresh the list
                fetchPublished();
            } catch (err) {
                console.error("Failed to delete blog", err);
                alert('Failed to delete blog. Please try again.');
            }
        }
    };

    const getStatusBadge = (status) => {
        const statusColors = {
            pending: 'status-pending',
            approved: 'status-approved',
            rejected: 'status-rejected',
            hidden: 'status-rejected'
        };
        return <span className={`status-tag ${statusColors[status] || 'status-pending'}`}>{status.toUpperCase()}</span>;
    };

    if (loading) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Loading published blogs...</h1>
                    <p>Please wait while we fetch the blog list.</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Error Loading Blogs</h1>
                    <p style={{color: 'var(--comic-primary)'}}>{error}</p>
                    <button 
                        className="comic-button primary" 
                        onClick={fetchPublished}
                        style={{marginTop: '1rem'}}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="page-title"><h1>Manage Published Blogs</h1></div>
            
            <div className="comic-panel">
                <h2>Published Blogs ({blogs.length} total)</h2>
                
                {blogs.length > 0 ? (
                    blogs.map(blog => (
                        <div key={blog._id} style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            borderBottom: '2px solid #eee', 
                            padding: '1.5rem 0',
                            flexWrap: 'wrap',
                            gap: '1rem'
                        }}>
                            <div style={{flex: 1, minWidth: '200px'}}>
                                <div style={{marginBottom: '0.5rem'}}>
                                    <strong style={{fontSize: '1.1rem'}}>{blog.title}</strong>
                                </div>
                                <div style={{color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                                    By: {blog.authorId?.username || 'Unknown Author'}
                                </div>
                                <div style={{color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                                    Published: {new Date(blog.createdAt).toLocaleDateString()}
                                </div>
                                <div>
                                    {getStatusBadge(blog.status)}
                                </div>
                            </div>
                            
                            <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap'}}>
                                <Link 
                                    to={`/admin/review/${blog._id}`} 
                                    className="comic-button"
                                    style={{minWidth: '100px'}}
                                >
                                    Review
                                </Link>
                                <button 
                                    className="comic-button danger" 
                                    onClick={() => handleDelete(blog._id, blog.title)}
                                    style={{minWidth: '100px'}}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{textAlign: 'center', padding: '3rem'}}>
                        <p style={{fontSize: '1.2rem', color: '#666'}}>
                            No published blogs found. 
                        </p>
                        <p style={{color: '#999'}}>
                            Approved blogs will appear here for management.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageBlogsPage;