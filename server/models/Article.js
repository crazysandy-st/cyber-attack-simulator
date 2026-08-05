import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    readTime: { type: String, default: '5 min read' },
    author: { type: String, default: 'Security Engineering Team' },
    excerpt: { type: String, required: true },
    content: { type: String }
  },
  { timestamps: true }
);

export const Article = mongoose.model('Article', articleSchema);
