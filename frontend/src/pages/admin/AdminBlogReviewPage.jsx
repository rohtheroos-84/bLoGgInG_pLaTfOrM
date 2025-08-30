import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import * as api from '../../api';

const AdminBlogReviewPage = () => {
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                setError('');
                const response = await api.getBlogForReview(id);
                setBlog(response.data.data);
            } catch (err) {
                console.error('Failed to fetch blog:', err);
                setError(err.response?.data?.error || 'Failed to load blog for review');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchBlog();
        }
    }, [id]);

    const handleAction = async (action) => {
        if (!blog) return;
        
        try {
            setActionLoading(true);
            
            if (action === 'approve') {
                await api.approveBlog(blog._id);
            } else if (action === 'reject') {
                await api.rejectBlog(blog._id);
            }
            
            // Navigate back to admin dashboard
            navigate('/admin', { 
                state: { 
                    message: `Blog "${blog.title}" has been ${action === 'approve' ? 'approved' : 'rejected'} successfully!` 
                } 
            });
        } catch (err) {
            console.error(`Failed to ${action} blog:`, err);
            setError(`Failed to ${action} blog. Please try again.`);
        } finally {
            setActionLoading(false);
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
                    <h1>Loading blog for review...</h1>
                    <p>Please wait while we fetch the blog content.</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Error Loading Blog</h1>
                    <p style={{color: 'var(--comic-primary)'}}>{error}</p>
                    <button 
                        className="comic-button primary" 
                        onClick={() => navigate('/admin')}
                        style={{marginTop: '1rem'}}
                    >
                        Back to Admin Dashboard
                    </button>
                </div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Blog Not Found</h1>
                    <p>The blog you're looking for doesn't exist or has been deleted.</p>
                    <button 
                        className="comic-button primary" 
                        onClick={() => navigate('/admin')}
                        style={{marginTop: '1rem'}}
                    >
                        Back to Admin Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="comic-panel">
                <div className="page-title">
                    <h1>Review: {blog.title}</h1>
                </div>
                
                {/* Blog Status and Author Info */}
                <div style={{marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                        <div>
                            <strong>Author:</strong> {blog.authorId?.username || 'Unknown Author'} ({blog.authorId?.email || 'No email'})
                        </div>
                        <div>
                            <strong>Status:</strong> {getStatusBadge(blog.status)}
                        </div>
                    </div>
                    <div>
                        <strong>Submitted:</strong> {new Date(blog.createdAt).toLocaleString()}
                    </div>
                    {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
                        <div>
                            <strong>Last Updated:</strong> {new Date(blog.updatedAt).toLocaleString()}
                        </div>
                    )}
                </div>

                {/* Blog Content */}
                <div style={{marginBottom: '2rem'}}>
                    <h3>Content Preview:</h3>
                    <div className="blog-content" style={{
                        maxHeight: '400px', 
                        overflowY: 'auto', 
                        border: '2px solid var(--comic-border)', 
                        padding: '1rem', 
                        backgroundColor: '#fff',
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        maxWidth: '100%'
                    }}>
                        <ReactMarkdown>{blog.content}</ReactMarkdown>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{textAlign: 'center', borderTop: '3px solid var(--comic-border)', paddingTop: '2rem'}}>
                    <h3>Review Actions:</h3>
                    
                    {blog.status === 'pending' && (
                        <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
                            <button 
                                className="comic-button" 
                                onClick={() => handleAction('approve')}
                                disabled={actionLoading}
                                style={{minWidth: '150px'}}
                            >
                                {actionLoading ? 'Approving...' : '✅ Approve Blog'}
                            </button>
                            <button 
                                className="comic-button danger" 
                                onClick={() => handleAction('reject')}
                                disabled={actionLoading}
                                style={{minWidth: '150px'}}
                            >
                                {actionLoading ? 'Rejecting...' : '❌ Reject Blog'}
                            </button>
                        </div>
                    )}
                    
                    {blog.status === 'approved' && (
                        <div style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--comic-secondary)', fontWeight: 'bold'}}>
                                ✅ This blog has already been approved and is published.
                            </p>
                        </div>
                    )}
                    
                    {blog.status === 'rejected' && (
                        <div style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--comic-primary)', fontWeight: 'bold'}}>
                                ❌ This blog has been rejected.
                            </p>
                        </div>
                    )}
                    
                    <div style={{marginTop: '2rem'}}>
                        <button 
                            className="comic-button primary" 
                            onClick={() => navigate('/admin')}
                            disabled={actionLoading}
                        >
                            ← Back to Admin Dashboard
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminBlogReviewPage;