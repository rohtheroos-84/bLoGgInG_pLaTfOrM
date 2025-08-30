import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../../api';

const CreateBlogPage = () => {
    const [blogData, setBlogData] = useState({ title: '', content: '' });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [charCount, setCharCount] = useState(0);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!blogData.title.trim() || !blogData.content.trim()) {
            setMessage('Please fill in both title and content!');
            return;
        }

        try {
            setLoading(true);
            setMessage('');
            await api.createBlog(blogData);
            setMessage('🎉 Success! Your story is off to the editors!');
            setTimeout(() => navigate('/my-blogs'), 2000);
        } catch (error) {
            console.error('Failed to create blog:', error);
            setMessage('💥 CRASH! Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBlogData({ ...blogData, [name]: value });
        
        if (name === 'content') {
            setCharCount(value.length);
        }
    };

    const getCharCountColor = () => {
        if (charCount < 100) return '#ff6b6b';
        if (charCount < 500) return '#ffa726';
        return '#66bb6a';
    };

    return (
        <div className="container">
            {/* Hero Section */}
            <div className="comic-panel" style={{
                marginBottom: '2rem',
                textAlign: 'center',
                padding: '2rem',
                background: 'linear-gradient(135deg, var(--comic-accent) 0%, var(--comic-secondary) 100%)',
                border: '4px solid var(--comic-border)'
            }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    color: 'var(--comic-border)',
                    textShadow: '2px 2px 0 white'
                }}>
                    ✍️ Write Your Epic Story!
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--comic-border)',
                    fontWeight: 'bold'
                }}>
                    Share your thoughts, ideas, and creativity with the world!
                </p>
            </div>

            {/* Writing Tips */}
            <div className="comic-panel" style={{
                marginBottom: '2rem',
                backgroundColor: '#e8f5e8',
                border: '3px solid #4caf50'
            }}>
                <h3 style={{color: '#2e7d32', marginBottom: '1rem'}}>💡 Writing Tips</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '1rem'
                }}>
                    <div style={{padding: '0.5rem'}}>
                        <strong>📝 Title:</strong> Make it catchy and descriptive
                    </div>
                    <div style={{padding: '0.5rem'}}>
                        <strong>📖 Content:</strong> Use Markdown for rich formatting
                    </div>
                    <div style={{padding: '0.5rem'}}>
                        <strong>🎯 Focus:</strong> Write about what excites you
                    </div>
                    <div style={{padding: '0.5rem'}}>
                        <strong>⏰ Length:</strong> Aim for at least 100 characters
                    </div>
                </div>
            </div>

            {/* Blog Creation Form */}
            <form className="comic-panel" onSubmit={handleSubmit} style={{marginBottom: '2rem'}}>
                <div className="page-title">
                    <h1>Create Your Story</h1>
                </div>

                {message && (
                    <div className="comic-panel" style={{
                        color: message.includes('Success') ? 'var(--comic-border)' : 'var(--comic-primary)',
                        background: message.includes('Success') ? '#d4edda' : '#ffebee',
                        border: `3px solid ${message.includes('Success') ? '#28a745' : 'var(--comic-primary)'}`,
                        marginBottom: '2rem',
                        padding: '1rem',
                        textAlign: 'center',
                        fontWeight: 'bold'
                    }}>
                        {message}
                    </div>
                )}

                <div className="form-group">
                    <label>📝 Story Title</label>
                    <input
                        className="comic-input"
                        type="text"
                        name="title"
                        value={blogData.title}
                        onChange={handleChange}
                        placeholder="Enter an amazing title for your story..."
                        required
                        maxLength={200}
                        style={{fontSize: '1.1rem'}}
                    />
                    <div style={{
                        textAlign: 'right',
                        fontSize: '0.9rem',
                        color: '#666',
                        marginTop: '0.25rem'
                    }}>
                        {blogData.title.length}/200 characters
                    </div>
                </div>

                <div className="form-group">
                    <label>📖 Story Content (Markdown Supported!)</label>
                    <div style={{
                        backgroundColor: '#f8f9fa',
                        padding: '1rem',
                        border: '2px solid var(--comic-border)',
                        borderRadius: '4px',
                        marginBottom: '0.5rem'
                    }}>
                        <h4 style={{marginBottom: '0.5rem', color: 'var(--comic-secondary)'}}>Markdown Guide:</h4>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '0.5rem',
                            fontSize: '0.9rem'
                        }}>
                            <div><code>**bold**</code> → <strong>bold</strong></div>
                            <div><code>*italic*</code> → <em>italic</em></div>
                            <div><code># Heading</code> → Large heading</div>
                            <div><code>[link](url)</code> → Clickable link</div>
                            <div><code>![alt](url)</code> → Image</div>
                            <div><code>`code`</code> → Inline code</div>
                        </div>
                    </div>
                    <textarea
                        className="comic-textarea"
                        name="content"
                        value={blogData.content}
                        onChange={handleChange}
                        rows="15"
                        placeholder="Write your amazing story here... Use Markdown for rich formatting!"
                        required
                        style={{
                            fontSize: '1rem',
                            lineHeight: '1.6',
                            fontFamily: 'monospace'
                        }}
                    />
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '0.5rem'
                    }}>
                        <div style={{
                            fontSize: '0.9rem',
                            color: getCharCountColor(),
                            fontWeight: 'bold'
                        }}>
                            {charCount} characters
                            {charCount < 100 && ' (aim for at least 100)'}
                        </div>
                        <div style={{
                            fontSize: '0.9rem',
                            color: '#666'
                        }}>
                            Estimated reading time: {Math.ceil(charCount / 200)} min
                        </div>
                    </div>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                }}>
                    <button
                        type="submit"
                        className="comic-button primary"
                        disabled={loading || !blogData.title.trim() || !blogData.content.trim()}
                        style={{
                            fontSize: '1.2rem',
                            padding: '12px 30px',
                            minWidth: '200px'
                        }}
                    >
                        {loading ? '🚀 Submitting...' : '🚀 Submit For Review!'}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/my-blogs')}
                        className="comic-button"
                        style={{
                            fontSize: '1.2rem',
                            padding: '12px 30px',
                            minWidth: '200px'
                        }}
                    >
                        ← Back to My Stories
                    </button>
                </div>
            </form>

            {/* Preview Section */}
            {blogData.title && blogData.content && (
                <div className="comic-panel">
                    <h3 style={{marginBottom: '1rem', color: 'var(--comic-primary)'}}>
                        👀 Story Preview
                    </h3>
                    <div style={{
                        border: '2px solid var(--comic-border)',
                        padding: '1.5rem',
                        backgroundColor: '#fff',
                        borderRadius: '4px'
                    }}>
                        <h2 style={{
                            color: 'var(--comic-primary)',
                            marginBottom: '1rem',
                            borderBottom: '2px solid var(--comic-accent)',
                            paddingBottom: '0.5rem'
                        }}>
                            {blogData.title}
                        </h2>
                                                   <div style={{
                               lineHeight: '1.6',
                               color: 'var(--comic-border)',
                               wordWrap: 'break-word',
                               overflowWrap: 'break-word',
                               maxWidth: '100%'
                           }}>
                               {blogData.content.length > 300
                                   ? `${blogData.content.substring(0, 300)}...`
                                   : blogData.content
                               }
                           </div>
                        {blogData.content.length > 300 && (
                            <div style={{
                                marginTop: '1rem',
                                padding: '0.5rem',
                                backgroundColor: '#fff3cd',
                                border: '1px solid #ffeaa7',
                                borderRadius: '4px',
                                fontSize: '0.9rem',
                                color: '#856404'
                            }}>
                                ⚠️ Preview truncated. Your full story will be much longer!
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CreateBlogPage;