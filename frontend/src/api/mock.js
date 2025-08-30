// This file will act as our fake server

// --- FAKE DATA ---
const mockUsers = [
    { _id: 'user1', username: 'ComicFan', email: 'user@test.com', role: 'user' },
    { _id: 'admin1', username: 'SuperAdmin', email: 'admin@test.com', role: 'admin' },
];

const mockBlogs = [
    { 
        _id: 'blog1', 
        title: 'The Rise of Vite!', 
        content: 'Vite is a next-generation frontend tooling. It provides an extremely fast development environment and bundles your code for production.', 
        author: mockUsers[0], 
        status: 'approved', 
        createdAt: new Date('2025-08-28T10:00:00Z') 
    },
    { 
        _id: 'blog2', 
        title: 'Understanding React Hooks', 
        content: '## What are hooks?\n\nHooks are functions that let you “hook into” React state and lifecycle features from function components.', 
        author: mockUsers[0], 
        status: 'approved', 
        createdAt: new Date('2025-08-29T11:30:00Z') 
    },
    { 
        _id: 'blog3', 
        title: 'A Guide to CSS Grid', 
        content: 'CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay content out in rows and columns.', 
        author: mockUsers[1], 
        status: 'pending', 
        createdAt: new Date('2025-08-30T09:00:00Z') 
    },
    { 
        _id: 'blog4', 
        title: 'My Thoughts on MERN', 
        content: 'The MERN stack is a popular choice for building full-stack applications.', 
        author: mockUsers[0], 
        status: 'rejected', 
        createdAt: new Date('2025-08-25T15:00:00Z') 
    },
];

// --- FAKE API FUNCTIONS ---

// We wrap our responses in a Promise and setTimeout to mimic a real network request delay.
const mockApiCall = (data, delay = 500) => 
    new Promise(resolve => setTimeout(() => resolve({ data: { data } }), delay));

// AUTH
export const signup = (formData) => {
    console.log('Mock Signup called with:', formData);
    return mockApiCall({ message: 'Signup successful!' });
};

export const login = (formData) => {
    console.log('Mock Login called with:', formData);
    const isAdmin = formData.email.includes('admin');
    // Create a fake JWT token. In a real app, this is done by the server.
    const fakeToken = `fake-token-for-${isAdmin ? 'admin' : 'user'}`;
    // We need to manually encode a user object into the fake token for jwt-decode to work.
    const userPayload = isAdmin ? mockUsers[1] : mockUsers[0];
    const encodedPayload = btoa(JSON.stringify({ ...userPayload, exp: Math.floor(Date.now() / 1000) + 3600 }));
    const fullFakeToken = `header.${encodedPayload}.signature`;

    return new Promise(resolve => setTimeout(() => resolve({ data: { token: fullFakeToken } }), 500));
};


// BLOGS
export const getApprovedBlogs = () => {
    const approved = mockBlogs.filter(b => b.status === 'approved');
    return mockApiCall(approved);
};

export const getBlogById = (id) => {
    const blog = mockBlogs.find(b => b._id === id);
    return mockApiCall(blog);
};

export const getMyBlogs = () => {
    // Let's pretend the logged-in user is 'user1'
    const myBlogs = mockBlogs.filter(b => b.author._id === 'user1');
    return mockApiCall(myBlogs);
};

export const createBlog = (blogData) => {
    console.log('Creating new blog:', blogData);
    const newBlog = { ...blogData, _id: `blog${mockBlogs.length + 1}`, status: 'pending', author: mockUsers[0] };
    mockBlogs.push(newBlog);
    return mockApiCall(newBlog);
};

// ADMIN
export const getPendingBlogs = () => {
    const pending = mockBlogs.filter(b => b.status === 'pending');
    return mockApiCall(pending);
};

export const getPublishedBlogs = () => getApprovedBlogs(); // Same as approved for this mock

export const getBlogForReview = (id) => getBlogById(id);

export const approveBlog = (id) => {
    console.log(`Approving blog ${id}`);
    const blog = mockBlogs.find(b => b._id === id);
    if(blog) blog.status = 'approved';
    return mockApiCall(blog);
};

export const rejectBlog = (id) => {
    console.log(`Rejecting blog ${id}`);
    const blog = mockBlogs.find(b => b._id === id);
    if(blog) blog.status = 'rejected';
    return mockApiCall(blog);
};

export const deleteBlog = (id) => {
    console.log(`Deleting blog ${id}`);
    const index = mockBlogs.findIndex(b => b._id === id);
    if(index > -1) mockBlogs.splice(index, 1);
    return mockApiCall({ message: 'Blog deleted' });
};