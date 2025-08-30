import React, { useState, useEffect } from 'react';
import * as api from '../../api';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getAllUsers()
            .then(res => {
                setUsers(res.data.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch users", err);
                setError('Failed to load users');
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container"><h1>Loading users...</h1></div>;
    if (error) return <div className="container"><h1>Error: {error}</h1></div>;

    return (
        <div className="container">
            <div className="page-title"><h1>All Users</h1></div>
            <div className="comic-panel">
                <h2>User List ({users.length} total)</h2>
                {users.length > 0 ? users.map(user => (
                    <div key={user._id} style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        borderBottom: '2px solid #eee', 
                        padding: '1rem 0'
                    }}>
                        <div>
                            <strong>{user.username}</strong> ({user.email})
                            {user.isAdmin && <span className="status-tag status-approved" style={{marginLeft: '10px'}}>ADMIN</span>}
                        </div>
                        <div style={{color: '#666', fontSize: '0.9rem'}}>
                            Joined: {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                )) : <p>No users found.</p>}
            </div>
        </div>
    );
};

export default UsersPage;
