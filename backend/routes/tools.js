const express = require('express');
const auth = require('../middleware/auth');
const { generateVideoIdeas, generateScript, generateTitles } = require('../services/geminiService');

const router = express.Router();

// Middleware to check API key
const checkApiKey = async (req, res, next) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.userId);
    
    if (!user.apiKeys.gemini) {
      return res.status(400).json({ 
        message: 'Please set your Gemini API key in settings' 
      });
    }
    
    req.geminiApiKey = user.apiKeys.gemini;
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate video ideas
router.post('/video-ideas', auth, checkApiKey, async (req, res) => {
  try {
    const { topic } = req.body;
    
    if (!topic) {
      return res.status(400).json({ message: 'Topic is required' });
    }

    const ideas = await generateVideoIdeas(topic, req.geminiApiKey);
    res.json({ ideas });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate script
router.post('/script', auth, checkApiKey, async (req, res) => {
  try {
    const { title, tone } = req.body;
    
    if (!title || !tone) {
      return res.status(400).json({ message: 'Title and tone are required' });
    }

    const script = await generateScript({ title, tone }, req.geminiApiKey);
    res.json({ script });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate titles
router.post('/titles', auth, checkApiKey, async (req, res) => {
  try {
    const { topic } = req.body;
    
    if (!topic) {
      return res.status(400).json({ message: 'Topic is required' });
    }

    const titles = await generateTitles(topic, req.geminiApiKey);
    res.json({ titles });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get tool usage stats
router.get('/usage', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.userId);
    
    res.json({
      requests: user.usage.requests,
      plan: user.plan,
      lastReset: user.usage.lastReset
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
