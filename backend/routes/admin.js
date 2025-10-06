const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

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

// Login endpoint
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'admin' && password === 'admin') {
    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { username: 'admin' }
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  }
});

// Get all contact messages
router.get('/messages', authenticate, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Mark message as read
router.patch('/messages/:id/read', authenticate, async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete message
router.delete('/messages/:id', authenticate, async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

