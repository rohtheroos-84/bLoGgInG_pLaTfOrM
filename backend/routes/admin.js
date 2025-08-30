// routes/admin.js
import express from 'express';
import Blog from '../models/blog.js';
import User from '../models/user.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// list all users (admin only)
router.get('/users', verifyToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// list pending blogs
router.get('/blogs', verifyToken, requireAdmin, async (req, res) => {
  const pending = await Blog.find({ status: 'pending' })
    .sort({ createdAt: 1 })
    .populate('authorId', 'username email');
  res.json(pending);
});

// get any blog for admin review (including pending, rejected, etc.)
router.get('/blogs/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('authorId', 'username email');
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

// approve
router.patch('/blogs/:id/approve', verifyToken, requireAdmin, async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
  if (!blog) return res.status(404).json({ error: 'Not found' });
  res.json(blog);
});

// reject
router.patch('/blogs/:id/reject', verifyToken, requireAdmin, async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
  if (!blog) return res.status(404).json({ error: 'Not found' });
  res.json(blog);
});

// hide (for already approved)
router.patch('/blogs/:id/hide', verifyToken, requireAdmin, async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, { status: 'hidden' }, { new: true });
  if (!blog) return res.status(404).json({ error: 'Not found' });
  res.json(blog);
});

// delete
router.delete('/blogs/:id', verifyToken, requireAdmin, async (req, res) => {
  const out = await Blog.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ error: 'Not found' });
  res.json({ deleted: true });
});

export default router;
