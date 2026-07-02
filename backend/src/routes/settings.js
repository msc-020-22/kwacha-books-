const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');

// In-memory settings storage
const settings = new Map([
  ['company_name', 'Kwacha Books'],
  ['company_email', 'info@kwachabooks.local'],
  ['company_phone', ''],
  ['company_address', ''],
  ['company_city', 'Lilongwe'],
  ['company_country', 'Malawi'],
  ['tax_id', ''],
  ['vat_rate', '0.16'],
  ['currency', 'MWK'],
  ['timezone', 'Africa/Blantyre'],
  ['language', 'en']
]);

router.get('/', authMiddleware, (req, res) => {
  try {
    const settingsObj = {};
    settings.forEach((value, key) => {
      settingsObj[key] = value;
    });

    res.json({
      success: true,
      data: settingsObj
    });
  } catch (error) {
    logger.error('Get settings error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch settings' });
  }
});

router.put('/', authMiddleware, (req, res) => {
  try {
    const { key, value } = req.body;

    if (!key) {
      return res.status(400).json({
        success: false,
        message: 'Setting key required'
      });
    }

    settings.set(key, value);
    logger.info('Setting updated', { key });

    res.json({
      success: true,
      message: 'Setting updated successfully',
      data: { [key]: value }
    });
  } catch (error) {
    logger.error('Update setting error', error);
    res.status(500).json({ success: false, message: 'Failed to update setting' });
  }
});

module.exports = router;
