import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import * as api from '../../api';
import SearchBar from '../../components/SearchBar';
import LikeButton from '../../components/LikeButton';

const HomePage = () => {
    const [blogs, setBlogs] = useState([]);
    const [trendingBlogs, setTrendingBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [trendingLoading, setTrendingLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchResults, setSearchResults] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('latest');

    const query = searchParams.get('q');

    useEffect(() => {
        if (query) {
            handleSearch(query);
        } else {
            fetchBlogs();
            fetchTrendingBlogs();
        }
    }, [query]);

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            const response = await api.getApprovedBlogs();
            setBlogs(response.data.data);
        } catch (err) {
            console.error("Failed to fetch blogs:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchTrendingBlogs = async () => {
        try {
            setTrendingLoading(true);
            const response = await api.getTrendingBlogs();
            setTrendingBlogs(response.data.data);
        } catch (err) {
            console.error("Failed to fetch trending blogs:", err);
        } finally {
            setTrendingLoading(false);
        }
    };

    const handleSearch = async (searchQuery) => {
        if (!searchQuery.trim()) {
            setSearchResults(null);
            return;
        }

        try {
            setSearchLoading(true);
            const response = await api.searchBlogs(searchQuery);
            setSearchResults(response.data.data);
            setActiveTab('search');
        } catch (err) {
            console.error("Search failed:", err);
            setSearchResults({ blogs: [], total: 0 });
        } finally {
            setSearchLoading(false);
        }
    };

    const handleLikeChange = (blogId, newLikes, newIsLiked) => {
        // Update likes in the current blog lists
        const updateBlogLikes = (blogList) => 
            blogList.map(blog => 
                blog._id === blogId 
                    ? { ...blog, likes: newLikes, likedBy: newIsLiked ? [...(blog.likedBy || []), 'current-user'] : (blog.likedBy || []).filter(id => id !== 'current-user') }
                    : blog
            );

        setBlogs(updateBlogLikes(blogs));
        setTrendingBlogs(updateBlogLikes(trendingBlogs));
        if (searchResults) {
            setSearchResults({
                ...searchResults,
                blogs: updateBlogLikes(searchResults.blogs)
            });
        }
    };

    const renderBlogCard = (blog) => (
        <article key={blog._id} className="comic-panel" style={{
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Blog Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div style={{flex: 1}}>
                    <h2 style={{
                        fontSize: '1.8rem',
                        marginBottom: '0.5rem',
                        color: 'var(--comic-primary)'
                    }}>
                        {blog.title}
                    </h2>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <span style={{color: '#666', fontWeight: 'bold'}}>
                            By {blog.authorId?.username || 'Unknown Author'}
                        </span>
                        <span style={{color: '#999', fontSize: '0.9rem'}}>
                            {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                
                {/* Engagement Stats */}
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
                        padding: '4px 8px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '12px',
                        fontSize: '0.9rem'
                    }}>
                        💬 {blog.commentsCount || 0}
                    </div>
                    <LikeButton
                        blogId={blog._id}
                        initialLikes={blog.likes || 0}
                        initialIsLiked={blog.likedBy?.includes('current-user') || false}
                        onLikeChange={(newLikes, newIsLiked) => handleLikeChange(blog._id, newLikes, newIsLiked)}
                    />
                </div>
            </div>

            {/* Blog Content Preview */}
            <div style={{
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                color: 'var(--comic-border)',
                wordWrap: 'break-word',
                overflowWrap: 'break-word',
                maxWidth: '100%'
            }}>
                {blog.content.length > 200 
                    ? `${blog.content.substring(0, 200)}...` 
                    : blog.content
                }
            </div>

            {/* Action Buttons */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <Link to={`/blogs/${blog._id}`} className="comic-button primary">
                    📖 Read Full Story
                </Link>
                <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    alignItems: 'center'
                }}>
                    <span style={{fontSize: '0.9rem', color: '#666'}}>
                        {blog.likes || 0} likes • {blog.commentsCount || 0} comments
                    </span>
                </div>
            </div>
        </article>
    );

    const renderTabContent = () => {
        if (activeTab === 'search' && searchResults) {
            return (
                <div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '2rem',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <h2>Search Results for "{query}"</h2>
                        <span style={{color: '#666'}}>
                            {searchResults.total} result{searchResults.total !== 1 ? 's' : ''} found
                        </span>
                    </div>
                    {searchLoading ? (
                        <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                            <h3>Searching...</h3>
                        </div>
                    ) : searchResults.blogs.length > 0 ? (
                        searchResults.blogs.map(renderBlogCard)
                    ) : (
                        <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                            <h3>No results found</h3>
                            <p style={{color: '#666'}}>Try different keywords or browse our latest stories!</p>
                        </div>
                    )}
                </div>
            );
        }

        if (activeTab === 'trending') {
            return (
                <div>
                    <h2 style={{marginBottom: '2rem'}}>🔥 Trending Stories</h2>
                    {trendingLoading ? (
                        <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                            <h3>Loading trending stories...</h3>
                        </div>
                    ) : trendingBlogs.length > 0 ? (
                        trendingBlogs.map(renderBlogCard)
                    ) : (
                        <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                            <h3>No trending stories yet</h3>
                            <p style={{color: '#666'}}>Be the first to create a viral story!</p>
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div>
                <h2 style={{marginBottom: '2rem'}}>📰 Latest Stories</h2>
                {loading ? (
                    <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                        <h3>Loading stories...</h3>
                    </div>
                ) : blogs.length > 0 ? (
                    blogs.map(renderBlogCard)
                ) : (
                    <div className="comic-panel" style={{textAlign: 'center', padding: '3rem'}}>
                        <h3>No stories yet!</h3>
                        <p style={{color: '#666'}}>Be the first to write a story!</p>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="container">
            {/* Hero Section with Search */}
            <div className="comic-panel" style={{
                marginBottom: '3rem',
                textAlign: 'center',
                padding: '3rem 2rem',
                background: 'linear-gradient(135deg, var(--comic-secondary) 0%, var(--comic-primary) 100%)',
                color: 'white',
                border: '4px solid var(--comic-border)'
            }}>
                <h1 style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    textShadow: '3px 3px 0 var(--comic-border)'
                }}>
                    🚀 Welcome to !ZAP!ZAP!ZAP!
                </h1>
                <p style={{
                    fontSize: '1.3rem',
                    marginBottom: '2rem',
                    opacity: 0.9
                }}>
                    Discover amazing stories, share your thoughts, and join the conversation!
                </p>
                <SearchBar 
                    onSearch={handleSearch}
                    placeholder="Search for stories, authors, or topics..."
                />
            </div>

            {/* Navigation Tabs */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem',
                flexWrap: 'wrap'
            }}>
                <button
                    onClick={() => setActiveTab('latest')}
                    className={`comic-button ${activeTab === 'latest' ? 'primary' : ''}`}
                    style={{minWidth: '120px'}}
                >
                    📰 Latest
                </button>
                <button
                    onClick={() => setActiveTab('trending')}
                    className={`comic-button ${activeTab === 'trending' ? 'primary' : ''}`}
                    style={{minWidth: '120px'}}
                >
                    🔥 Trending
                </button>
                {query && (
                    <button
                        onClick={() => setActiveTab('search')}
                        className={`comic-button ${activeTab === 'search' ? 'primary' : ''}`}
                        style={{minWidth: '120px'}}
                    >
                    🔍 Search
                    </button>
                )}
            </div>

            {/* Content Area */}
            {renderTabContent()}
        </div>
    );
};

export default HomePage;