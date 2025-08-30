import axios from 'axios';  // Now we need axios for the real API
// import * as mockApi from './mock.js'; // Comment out mock imports

// --- REAL API CALLS ---
const API = axios.create({ baseURL: 'https://zync-backend-xbt7.onrender.com/api' });

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

// AUTH
export const signup = (formData) => {
    console.log('Signup request data:', formData);
    return API.post('/auth/signup', formData)
        .then(res => {
            console.log('Signup response:', res.data);
            return res;
        })
        .catch(err => {
            console.error('Signup error:', err.response?.data || err.message);
            throw err;
        });
};
export const login = (formData) => {
    console.log('Login request data:', formData);
    return API.post('/auth/login', formData)
        .then(res => {
            console.log('Login response:', res.data);
            return res;
        })
        .catch(err => {
            console.error('Login error:', err.response?.data || err.message);
            throw err;
        });
};

// BLOGS
export const getApprovedBlogs = () => API.get('/blogs/approved').then(res => ({ data: { data: res.data } }));
export const getBlogById = (id) => API.get(`/blogs/${id}`).then(res => ({ data: { data: res.data } }));
export const createBlog = (blogData) => API.post('/blogs', blogData).then(res => ({ data: { data: res.data } }));
export const getMyBlogs = () => API.get('/blogs/mine').then(res => ({ data: { data: res.data } }));
export const getTrendingBlogs = () => API.get('/blogs/trending').then(res => ({ data: { data: res.data } }));
export const searchBlogs = (query, page = 1) => API.get(`/blogs/search?q=${encodeURIComponent(query)}&page=${page}`).then(res => ({ data: { data: res.data } }));
export const likeBlog = (id) => API.patch(`/blogs/${id}/like`).then(res => ({ data: { data: res.data } }));

// ADMIN
export const getPendingBlogs = () => API.get('/admin/blogs').then(res => ({ data: { data: res.data } }));
export const getPublishedBlogs = () => API.get('/blogs/approved').then(res => ({ data: { data: res.data } })); // Same as approved
export const getBlogForReview = (id) => API.get(`/admin/blogs/${id}`).then(res => ({ data: { data: res.data } }));
export const approveBlog = (id) => API.patch(`/admin/blogs/${id}/approve`).then(res => ({ data: { data: res.data } }));
export const rejectBlog = (id) => API.patch(`/admin/blogs/${id}/reject`).then(res => ({ data: { data: res.data } }));
export const deleteBlog = (id) => API.delete(`/admin/blogs/${id}`).then(res => ({ data: { data: res.data } }));
export const getAllUsers = () => API.get('/admin/users').then(res => ({ data: { data: res.data } }));

// COMMENTS
export const getComments = (blogId) => API.get(`/comments/blog/${blogId}`).then(res => ({ data: { data: res.data } }));
export const addComment = (commentData) => API.post('/comments', commentData).then(res => ({ data: { data: res.data } }));
export const deleteComment = (id) => API.delete(`/comments/${id}`).then(res => ({ data: { data: res.data } }));

/* // --- MOCK API WIRING (commented out) ---
// We export the functions from our mock file. The rest of the app won't know the difference!

export const signup = mockApi.signup;
export const login = mockApi.login;

export const getApprovedBlogs = mockApi.getApprovedBlogs;
export const getBlogById = mockApi.getBlogById;
export const createBlog = mockApi.createBlog;
export const getMyBlogs = mockApi.getMyBlogs;

export const getPendingBlogs = mockApi.getPendingBlogs;
export const getPublishedBlogs = mockApi.getPublishedBlogs;
export const getBlogForReview = mockApi.getBlogForReview;
export const approveBlog = mockApi.approveBlog;
export const rejectBlog = mockApi.rejectBlog;
export const deleteBlog = mockApi.deleteBlog;
*/