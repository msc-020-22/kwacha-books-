const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const logger = require('../utils/logger');

router.get('/', authMiddleware, authorize(['admin']), (req, res) => {
  try {
    res.json({
      success: true,
      data: [],
      count: 0
    });
  } catch (error) {
    logger.error('Get users error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

router.post('/', authMiddleware, authorize(['admin']), (req, res) => {
  try {
    const { email, firstName, lastName, role } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email required'
      });
    }

    res.status(201).json({
      success: true,
      message: 'User invited successfully',
      data: {
        email,
        firstName,
        lastName,
        role: role || 'user',
        status: 'pending_invite'
      }
    });
  } catch (error) {
    logger.error('Create user error', error);
    res.status(500).json({ success: false, message: 'Failed to invite user' });
  }
});

module.exports = router;
