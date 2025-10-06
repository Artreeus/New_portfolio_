const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');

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

// Get all gallery items (public)
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    let query = {};

    if (category) query.category = category;
    if (featured) query.featured = true;

    const items = await Gallery.find(query).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single gallery item by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new gallery item (protected)
router.post('/', authenticate, async (req, res) => {
  try {
    const item = new Gallery(req.body);
    await item.save();
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update gallery item (protected)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const item = await Gallery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!item) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete gallery item (protected)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    
    if (!item) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

