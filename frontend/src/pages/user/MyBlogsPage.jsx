import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../../api';
import SearchBar from '../../components/SearchBar';

const MyBlogsPage = () => {
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchMyBlogs();
    }, []);

    const fetchMyBlogs = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await api.getMyBlogs();
            setBlogs(response.data.data);
            setFilteredBlogs(response.data.data);
        } catch (err) {
            console.error("Error fetching my blogs", err);
            setError('Failed to load your blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (query) => {
        if (!query.trim()) {
            setFilteredBlogs(blogs);
            return;
        }

        const filtered = blogs.filter(blog => 
            blog.title.toLowerCase().includes(query.toLowerCase()) ||
            blog.content.toLowerCase().includes(query.toLowerCase()) ||
            blog.status.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredBlogs(filtered);
    };

    const getStatusClass = (status) => {
        if (status === 'pending') return 'status-pending';
        if (status === 'approved') return 'status-approved';
        if (status === 'rejected') return 'status-rejected';
        return '';
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return '⏳';
            case 'approved': return '✅';
            case 'rejected': return '❌';
            default: return '❓';
        }
    };

    const getBlogStats = () => {
        const stats = {
            total: blogs.length,
            pending: blogs.filter(blog => blog.status === 'pending').length,
            approved: blogs.filter(blog => blog.status === 'approved').length,
            rejected: blogs.filter(blog => blog.status === 'rejected').length
        };
        return stats;
    };

    const stats = getBlogStats();

    if (loading) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Loading your stories...</h1>
                    <p>Please wait while we fetch your blog collection.</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                    <h1>Error Loading Stories</h1>
                    <p style={{color: 'var(--comic-primary)'}}>{error}</p>
                    <button 
                        className="comic-button primary" 
                        onClick={fetchMyBlogs}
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
            <div className="page-title"><h1>My Stories</h1></div>

            {/* Stats Section */}
            <div className="comic-panel" style={{marginBottom: '2rem'}}>
                <h2>Your Writing Stats</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '1rem',
                    marginTop: '1rem'
                }}>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#e3f2fd', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-secondary)'}}>{stats.total}</div>
                        <div>Total Stories</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#fff3e0', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-accent)'}}>{stats.pending}</div>
                        <div>Pending Review</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#e8f5e8', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: '#28a745'}}>{stats.approved}</div>
                        <div>Published</div>
                    </div>
                    <div style={{textAlign: 'center', padding: '1rem', backgroundColor: '#ffebee', border: '2px solid var(--comic-border)', borderRadius: '4px'}}>
                        <div style={{fontSize: '2rem', fontWeight: 'bold', color: 'var(--comic-primary)'}}>{stats.rejected}</div>
                        <div>Rejected</div>
                    </div>
                </div>
            </div>

            {/* Search Section */}
            <div className="comic-panel" style={{marginBottom: '2rem'}}>
                <h2>Search Your Stories</h2>
                <SearchBar 
                    onSearch={handleSearch}
                    placeholder="Search by title, content, or status..."
                />
                <div style={{
                    marginTop: '1rem',
                    textAlign: 'center',
                    color: '#666',
                    fontSize: '0.9rem'
                }}>
                    Found {filteredBlogs.length} of {blogs.length} stories
                </div>
            </div>

            {/* Stories List */}
            <div className="comic-panel">
                <h2>Your Story Collection</h2>
                
                {filteredBlogs.length > 0 ? (
                    <div style={{marginTop: '1rem'}}>
                        {filteredBlogs.map(blog => (
                            <div key={blog._id} className="comic-panel" style={{
                                marginBottom: '1rem',
                                border: '3px solid var(--comic-border)',
                                backgroundColor: '#fff'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    flexWrap: 'wrap',
                                    gap: '1rem'
                                }}>
                                    <div style={{flex: 1, minWidth: '200px'}}>
                                        <h3 style={{
                                            fontSize: '1.4rem',
                                            marginBottom: '0.5rem',
                                            color: 'var(--comic-primary)'
                                        }}>
                                            {blog.title}
                                        </h3>
                                        <div style={{
                                            color: '#666',
                                            fontSize: '0.9rem',
                                            marginBottom: '0.5rem'
                                        }}>
                                            Created: {new Date(blog.createdAt).toLocaleDateString()}
                                        </div>
                                                                                       <div style={{
                                                   lineHeight: '1.5',
                                                   color: 'var(--comic-border)',
                                                   marginBottom: '1rem',
                                                   wordWrap: 'break-word',
                                                   overflowWrap: 'break-word',
                                                   maxWidth: '100%'
                                               }}>
                                                   {blog.content.length > 150
                                                       ? `${blog.content.substring(0, 150)}...`
                                                       : blog.content
                                                   }
                                               </div>
                                    </div>
                                    
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'flex-end',
                                        gap: '0.5rem'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <span style={{fontSize: '1.2rem'}}>
                                                {getStatusIcon(blog.status)}
                                            </span>
                                            <span className={`status-tag ${getStatusClass(blog.status)}`}>
                                                {blog.status.toUpperCase()}
                                            </span>
                                        </div>
                                        
                                        <div style={{
                                            display: 'flex',
                                            gap: '0.5rem',
                                            flexWrap: 'wrap'
                                        }}>
                                            {blog.status === 'approved' && (
                                                <Link 
                                                    to={`/blogs/${blog._id}`} 
                                                    className="comic-button"
                                                    style={{minWidth: '100px'}}
                                                >
                                                    👁️ View
                                                </Link>
                                            )}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '4px 8px',
                                                backgroundColor: '#f0f0f0',
                                                borderRadius: '12px',
                                                fontSize: '0.9rem'
                                            }}>
                                                ❤️ {blog.likes || 0}
                                            </div>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '4px 8px',
                                                backgroundColor: '#f0f0f0',
                                                borderRadius: '12px',
                                                fontSize: '0.9rem'
                                            }}>
                                                💬 {blog.commentsCount || 0}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : blogs.length === 0 ? (
                    <div style={{textAlign: 'center', padding: '3rem'}}>
                        <h3 style={{color: '#666', marginBottom: '1rem'}}>
                            You haven't written any stories yet!
                        </h3>
                        <p style={{color: '#999', marginBottom: '2rem'}}>
                            Start your writing journey by creating your first story.
                        </p>
                        <Link to="/create-blog" className="comic-button primary">
                            ✍️ Write Your First Story!
                        </Link>
                    </div>
                ) : (
                    <div style={{textAlign: 'center', padding: '3rem'}}>
                        <h3 style={{color: '#666'}}>No stories match your search</h3>
                        <p style={{color: '#999'}}>Try different keywords or browse all your stories.</p>
                    </div>
                )}
                </div>
        </div>
    );
};

export default MyBlogsPage;