import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import * as api from '../api';

const Comments = ({ blogId }) => {
    const { user } = useAuth();
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchComments();
    }, [blogId]);

    const fetchComments = async () => {
        try {
            setLoading(true);
            const response = await api.getComments(blogId);
            setComments(response.data.data);
        } catch (err) {
            console.error('Failed to fetch comments:', err);
            setError('Failed to load comments');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !user) return;

        try {
            setSubmitting(true);
            setError('');
            await api.addComment({
                content: newComment.trim(),
                blogId
            });
            setNewComment('');
            fetchComments(); // Refresh comments
        } catch (err) {
            console.error('Failed to add comment:', err);
            setError(err.response?.data?.error || 'Failed to add comment');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!window.confirm('Are you sure you want to delete this comment?')) return;

        try {
            await api.deleteComment(commentId);
            fetchComments(); // Refresh comments
        } catch (err) {
            console.error('Failed to delete comment:', err);
            setError('Failed to delete comment');
        }
    };

    const formatTimeAgo = (date) => {
        const now = new Date();
        const commentDate = new Date(date);
        const diffInSeconds = Math.floor((now - commentDate) / 1000);

        if (diffInSeconds < 60) return 'just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
        return commentDate.toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="comic-panel" style={{textAlign: 'center', padding: '2rem'}}>
                <h3>Loading comments...</h3>
            </div>
        );
    }

    return (
        <div className="comments-section">
            <h3 style={{marginBottom: '1rem', color: 'var(--comic-primary)'}}>
                💬 Comments ({comments.length})
            </h3>

            {error && (
                <div className="comic-panel" style={{
                    color: 'var(--comic-primary)',
                    background: '#ffebee',
                    border: '2px solid var(--comic-primary)',
                    marginBottom: '1rem',
                    padding: '1rem'
                }}>
                    {error}
                </div>
            )}

            {/* Add Comment Form */}
            {user && (
                <div className="comic-panel" style={{marginBottom: '2rem'}}>
                    <h4>Add a Comment</h4>
                    <form onSubmit={handleSubmitComment}>
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Share your thoughts..."
                            className="comic-textarea"
                            rows="3"
                            required
                            disabled={submitting}
                        />
                        <button
                            type="submit"
                            className="comic-button primary"
                            disabled={!newComment.trim() || submitting}
                            style={{marginTop: '0.5rem'}}
                        >
                            {submitting ? 'Posting...' : '💬 Post Comment'}
                        </button>
                    </form>
                </div>
            )}

            {/* Comments List */}
            <div className="comments-list">
                {comments.length === 0 ? (
                    <div className="comic-panel" style={{textAlign: 'center', padding: '2rem'}}>
                        <p style={{color: '#666', fontSize: '1.1rem'}}>
                            No comments yet. Be the first to share your thoughts!
                        </p>
                    </div>
                ) : (
                    comments.map(comment => (
                        <div key={comment._id} className="comment-item" style={{
                            border: '2px solid var(--comic-border)',
                            borderRadius: '8px',
                            padding: '1rem',
                            marginBottom: '1rem',
                            backgroundColor: '#fff',
                            boxShadow: '4px 4px 0 var(--comic-border)'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '0.5rem'
                            }}>
                                <div>
                                    <strong style={{color: 'var(--comic-secondary)'}}>
                                        {comment.authorId?.username || 'Unknown User'}
                                    </strong>
                                    <span style={{
                                        color: '#666',
                                        fontSize: '0.9rem',
                                        marginLeft: '0.5rem'
                                    }}>
                                        {formatTimeAgo(comment.createdAt)}
                                    </span>
                                </div>
                                {(user?.id === comment.authorId?._id || user?.isAdmin) && (
                                    <button
                                        onClick={() => handleDeleteComment(comment._id)}
                                        className="comic-button danger"
                                        style={{
                                            fontSize: '0.8rem',
                                            padding: '4px 8px',
                                            minWidth: 'auto'
                                        }}
                                    >
                                        🗑️
                                    </button>
                                )}
                            </div>
                                                               <div style={{
                                       lineHeight: '1.6',
                                       color: 'var(--comic-border)',
                                       wordWrap: 'break-word',
                                       overflowWrap: 'break-word',
                                       maxWidth: '100%'
                                   }}>
                                       {comment.content}
                                   </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Comments;
