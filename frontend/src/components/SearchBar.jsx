import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ onSearch, placeholder = "Search blogs...", className = "" }) => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim().length >= 2) {
            if (onSearch) {
                onSearch(query.trim());
            } else {
                navigate(`/search?q=${encodeURIComponent(query.trim())}`);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className={`search-form ${className}`}>
            <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                alignItems: 'center',
                maxWidth: '500px',
                margin: '0 auto'
            }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder}
                    className="comic-input"
                    style={{ 
                        flex: 1,
                        fontSize: '1.1rem',
                        padding: '12px 16px',
                        minWidth: '200px'
                    }}
                    minLength={2}
                />
                <button 
                    type="submit" 
                    className="comic-button primary"
                    disabled={query.trim().length < 2}
                    style={{ 
                        whiteSpace: 'nowrap',
                        padding: '12px 20px'
                    }}
                >
                    🔍 Search
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
