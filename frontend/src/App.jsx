import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout & Auth
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

// Page Imports
import HomePage from './pages/user/HomePage';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import SingleBlogPage from './pages/user/SingleBlogPage';
import CreateBlogPage from './pages/user/CreateBlogPage';
import MyBlogsPage from './pages/user/MyBlogsPage';
import ProfilePage from './pages/user/ProfilePage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBlogReviewPage from './pages/admin/AdminBlogReviewPage';
import ManageBlogsPage from './pages/admin/ManageBlogsPage';
import UsersPage from './pages/admin/UsersPage';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blogs/:id" element={<SingleBlogPage />} />

          {/* User Protected Routes */}
          <Route path="/create-blog" element={<ProtectedRoute><CreateBlogPage /></ProtectedRoute>} />
          <Route path="/my-blogs" element={<ProtectedRoute><MyBlogsPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/review/:id" element={<ProtectedRoute adminOnly={true}><AdminBlogReviewPage /></ProtectedRoute>} />
          <Route path="/admin/manage" element={<ProtectedRoute adminOnly={true}><ManageBlogsPage /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute adminOnly={true}><UsersPage /></ProtectedRoute>} />
        </Routes>
      </main>
    </Router>
  );
}
export default App;