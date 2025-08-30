import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import * as api from '../api';

const LikeButton = ({ blogId, initialLikes = 0, initialIsLiked = false, onLikeChange }) => {
    const { user } = useAuth();
    const [likes, setLikes] = useState(initialLikes);
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const [loading, setLoading] = useState(false);

    const handleLike = async () => {
        if (!user) {
            alert('Please log in to like posts!');
            return;
        }

        if (loading) return;

        try {
            setLoading(true);
            const response = await api.likeBlog(blogId);
            const { likes: newLikes, isLiked: newIsLiked } = response.data.data;
            
            setLikes(newLikes);
            setIsLiked(newIsLiked);
            
            if (onLikeChange) {
                onLikeChange(newLikes, newIsLiked);
            }
        } catch (err) {
            console.error('Failed to like blog:', err);
            alert('Failed to like post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleLike}
            disabled={loading}
            className="like-button"
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '8px 16px',
                border: '2px solid var(--comic-border)',
                borderRadius: '20px',
                backgroundColor: isLiked ? 'var(--comic-primary)' : 'var(--comic-accent)',
                color: isLiked ? 'white' : 'var(--comic-border)',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'var(--comic-font)',
                fontSize: '1rem',
                fontWeight: 'bold',
                transition: 'all 0.2s ease',
                boxShadow: '3px 3px 0 var(--comic-border)',
                opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
                if (!loading) {
                    e.target.style.transform = 'translate(1px, 1px)';
                    e.target.style.boxShadow = '2px 2px 0 var(--comic-border)';
                }
            }}
            onMouseLeave={(e) => {
                if (!loading) {
                    e.target.style.transform = 'translate(0, 0)';
                    e.target.style.boxShadow = '3px 3px 0 var(--comic-border)';
                }
            }}
        >
            <span style={{ fontSize: '1.2rem' }}>
                {isLiked ? '❤️' : '🤍'}
            </span>
            <span>{likes}</span>
            {loading && <span style={{ fontSize: '0.8rem' }}>...</span>}
        </button>
    );
};

export default LikeButton;
