// routes/blogs.js
import express from 'express';
import Blog from '../models/blog.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// submit blog (status = pending)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content)
      return res.status(400).json({ error: 'Title & content required' });

    const blog = await Blog.create({
      title,
      content,
      authorId: req.user._id,
      status: 'pending',
    });
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// user's blogs
router.get('/mine', verifyToken, async (req, res) => {
  const blogs = await Blog.find({ authorId: req.user._id }).sort({ createdAt: -1 });
  res.json(blogs);
});

// approved blogs for homepage (paginated simple)
router.get('/approved', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || 1));
  const limit = Math.min(50, parseInt(req.query.limit || 10));
  const skip = (page - 1) * limit;

  const blogs = await Blog.find({ status: 'approved' })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('authorId', 'username');

  res.json(blogs);
});

// get single blog (only approved or owner or admin - admin handled in admin routes)
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('authorId', 'username');
    if (!blog) return res.status(404).json({ error: 'Not found' });
    if (blog.status !== 'approved')
      return res.status(403).json({ error: 'Not accessible' });

    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

// Like/Unlike a blog
router.patch('/:id/like', verifyToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    if (blog.status !== 'approved') return res.status(403).json({ error: 'Cannot like unpublished blog' });

    const userId = req.user._id;
    const isLiked = blog.likedBy.includes(userId);

    if (isLiked) {
      // Unlike
      blog.likedBy = blog.likedBy.filter(id => id.toString() !== userId.toString());
      blog.likes = Math.max(0, blog.likes - 1);
    } else {
      // Like
      blog.likedBy.push(userId);
      blog.likes += 1;
    }

    await blog.save();
    res.json({ likes: blog.likes, isLiked: !isLiked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get trending blogs (based on likes and comments)
router.get('/trending', async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || 1));
    const limit = Math.min(50, parseInt(req.query.limit || 10));
    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ status: 'approved' })
      .sort({ likes: -1, commentsCount: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('authorId', 'username');

    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search blogs
router.get('/search', async (req, res) => {
  try {
    const { q: query, page = 1, limit = 10 } = req.query;
    
    if (!query || query.trim().length < 2) {
      return res.status(400).json({ error: 'Search query must be at least 2 characters' });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const blogs = await Blog.find({
      status: 'approved',
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } }
      ]
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('authorId', 'username');

    const total = await Blog.countDocuments({
      status: 'approved',
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } }
      ]
    });

    res.json({
      blogs,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
