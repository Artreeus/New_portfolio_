const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// Simple auth middleware
const authenticate = (req, res, next) => {
  const username = req.headers['x-admin-username'];
  const password = req.headers['x-admin-password'];
  
  if (username === 'admin' && password === 'admin') {
    next();
  } else {
    return res.status(401).json({ 
      success: false, 
      message: 'Unauthorized' 
    });
  }
};

// Get all published blogs (public)
router.get('/', async (req, res) => {
  try {
    const { category, tag, featured } = req.query;
    let query = { published: true };

    if (category) query.category = category;
    if (tag) query.tags = tag;
    if (featured) query.featured = true;

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single blog by ID or slug (public)
router.get('/:identifier', async (req, res) => {
  try {
    const blog = await Blog.findOne({
      $or: [
        { _id: req.params.identifier },
        { slug: req.params.identifier }
      ]
    });

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }

    // Increment views
    blog.views += 1;
    await blog.save();

    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new blog (protected)
router.post('/', authenticate, async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update blog (protected)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }
    
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete blog (protected)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }
    
    res.json({ success: true, message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

