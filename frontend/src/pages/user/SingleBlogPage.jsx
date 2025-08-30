import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import * as api from '../../api';
import LikeButton from '../../components/LikeButton';
import Comments from '../../components/Comments';

const SingleBlogPage = () => {
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { id } = useParams();

    useEffect(() => {
        fetchBlog();
    }, [id]);

    const fetchBlog = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await api.getBlogById(id);
            setBlog(response.data.data);
        } catch (err) {
            console.error("Failed to fetch blog:", err);
            setError(err.response?.data?.error || 'Blog not found');
        } finally {
            setLoading(false);
        }
    };

    const handleLikeChange = (newLikes, newIsLiked) => {
        if (blog) {
            setBlog({
                ...blog,
                likes: newLikes,
                likedBy: newIsLiked ? [...(blog.likedBy || []), 'current-user'] : (blog.likedBy || []).filter(id => id !== 'current-user')
            });
        }
    };

    if (loading) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Loading story...</h1>
                    <p>Please wait while we fetch the content.</p>
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Story Not Found</h1>
                    <p style={{color: 'var(--comic-primary)'}}>{error || 'The story you\'re looking for doesn\'t exist.'}</p>
                    <Link to="/" className="comic-button primary" style={{marginTop: '1rem', display: 'inline-block'}}>
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            {/* Blog Header */}
            <div className="comic-panel" style={{marginBottom: '2rem'}}>
                <div className="page-title">
                    <h1>{blog.title}</h1>
                </div>
                
                {/* Author and Meta Info */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    padding: '1rem',
                    backgroundColor: '#f8f9fa',
                    border: '2px solid var(--comic-border)',
                    borderRadius: '8px',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div>
                        <strong style={{color: 'var(--comic-secondary)'}}>
                            By {blog.authorId?.username || 'Unknown Author'}
                        </strong>
                        <div style={{color: '#666', fontSize: '0.9rem', marginTop: '0.25rem'}}>
                            Published on {new Date(blog.createdAt).toLocaleDateString()} at {new Date(blog.createdAt).toLocaleTimeString()}
                        </div>
                    </div>
                    
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '6px 12px',
                            backgroundColor: '#e3f2fd',
                            borderRadius: '16px',
                            fontSize: '0.9rem',
                            fontWeight: 'bold'
                        }}>
                            💬 {blog.commentsCount || 0} comments
                        </div>
                        <LikeButton
                            blogId={blog._id}
                            initialLikes={blog.likes || 0}
                            initialIsLiked={blog.likedBy?.includes('current-user') || false}
                            onLikeChange={handleLikeChange}
                        />
                    </div>
                </div>

                            {/* Blog Content */}
            <div className="blog-content" style={{
                lineHeight: '1.8',
                fontSize: '1.1rem',
                color: 'var(--comic-border)',
                wordWrap: 'break-word',
                overflowWrap: 'break-word',
                maxWidth: '100%'
            }}>
                <ReactMarkdown>{blog.content}</ReactMarkdown>
            </div>

                {/* Engagement Footer */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '2rem',
                    paddingTop: '2rem',
                    borderTop: '3px solid var(--comic-border)',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <span style={{fontSize: '1.1rem', fontWeight: 'bold'}}>
                            {blog.likes || 0} likes • {blog.commentsCount || 0} comments
                        </span>
                    </div>
                    <Link to="/" className="comic-button">
                        ← Back to Stories
                    </Link>
                </div>
            </div>

            {/* Comments Section */}
            <Comments blogId={blog._id} />
        </div>
    );
};

export default SingleBlogPage;