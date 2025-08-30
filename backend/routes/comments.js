// routes/comments.js
import express from 'express';
import Comment from '../models/comment.js';
import Blog from '../models/blog.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Get comments for a blog
router.get('/blog/:blogId', async (req, res) => {
  try {
    const comments = await Comment.find({ blogId: req.params.blogId })
      .populate('authorId', 'username')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a comment
router.post('/', verifyToken, async (req, res) => {
  try {
    const { content, blogId } = req.body;
    if (!content || !blogId) {
      return res.status(400).json({ error: 'Content and blogId required' });
    }

    // Check if blog exists and is approved
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    if (blog.status !== 'approved') {
      return res.status(403).json({ error: 'Cannot comment on unpublished blog' });
    }

    const comment = await Comment.create({
      content,
      blogId,
      authorId: req.user._id,
    });

    // Update blog's comment count
    await Blog.findByIdAndUpdate(blogId, { $inc: { commentsCount: 1 } });

    // Populate author info for response
    await comment.populate('authorId', 'username');

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a comment (only author or admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    // Check if user is author or admin
    if (comment.authorId.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ error: 'Not authorized to delete this comment' });
    }

    await Comment.findByIdAndDelete(req.params.id);
    
    // Update blog's comment count
    await Blog.findByIdAndUpdate(comment.blogId, { $inc: { commentsCount: -1 } });

    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
