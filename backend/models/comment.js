// models/comment.js
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    content: { type: String, required: true, trim: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
    likes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
