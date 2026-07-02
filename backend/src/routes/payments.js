const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');
const Decimal = require('decimal.js');

// In-memory data storage
const transactions = new Map();
const paymentMethods = new Map();

// Initialize payment methods
const initializePaymentMethods = () => {
  const methods = [
    { name: 'Cash', description: 'Physical cash payment', icon: 'cash', active: true },
    { name: 'Bank Transfer', description: 'Direct bank transfer', icon: 'bank', active: true },
    { name: 'Cheque', description: 'Cheque payment', icon: 'check', active: true },
    { name: 'AirtelMoney', description: 'Airtel mobile money', icon: 'mobile', active: true },
    { name: 'TNM Mpamba', description: 'TNM Mpamba mobile money', icon: 'mobile', active: true },
    { name: 'Zanaco Mobile', description: 'Zanaco mobile banking', icon: 'mobile', active: true },
    { name: 'Card Payment', description: 'Credit or debit card', icon: 'card', active: true }
  ];

  methods.forEach(method => {
    paymentMethods.set(method.name, {
      id: uuidv4(),
      ...method,
      createdAt: new Date()
    });
  });
};

initializePaymentMethods();

// Get Payment Methods
router.get('/methods', authMiddleware, (req, res) => {
  try {
    const methods = Array.from(paymentMethods.values());
    res.json({
      success: true,
      data: methods,
      count: methods.length
    });
  } catch (error) {
    logger.error('Get payment methods error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch payment methods' });
  }
});

// Record Transaction
router.post('/transactions', authMiddleware, (req, res) => {
  try {
    const { amount, paymentMethod, type, reference, description, relatedInvoice } = req.body;

    if (!amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Amount and payment method required'
      });
    }

    const transactionId = uuidv4();
    const transaction = {
      id: transactionId,
      amount: new Decimal(amount).toNumber(),
      paymentMethod,
      type: type || 'receipt', // 'receipt' or 'payment'
      reference,
      description,
      relatedInvoice,
      transactionDate: new Date(),
      recordedBy: req.user.id,
      status: 'completed',
      createdAt: new Date()
    };

    transactions.set(transactionId, transaction);
    logger.info('Transaction recorded', { transactionId, paymentMethod, amount });

    res.status(201).json({
      success: true,
      message: 'Transaction recorded successfully',
      data: transaction
    });
  } catch (error) {
    logger.error('Record transaction error', error);
    res.status(500).json({ success: false, message: 'Failed to record transaction' });
  }
});

// Get Transactions
router.get('/transactions', authMiddleware, (req, res) => {
  try {
    const { startDate, endDate, paymentMethod, type } = req.query;
    let transactionsList = Array.from(transactions.values());

    if (paymentMethod) {
      transactionsList = transactionsList.filter(t => t.paymentMethod === paymentMethod);
    }

    if (type) {
      transactionsList = transactionsList.filter(t => t.type === type);
    }

    if (startDate || endDate) {
      transactionsList = transactionsList.filter(t => {
        const tDate = new Date(t.transactionDate);
        if (startDate && tDate < new Date(startDate)) return false;
        if (endDate && tDate > new Date(endDate)) return false;
        return true;
      });
    }

    transactionsList.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));

    const totalAmount = transactionsList.reduce((sum, t) => sum + t.amount, 0);

    res.json({
      success: true,
      data: transactionsList,
      count: transactionsList.length,
      summary: {
        totalAmount,
        totalTransactions: transactionsList.length
      }
    });
  } catch (error) {
    logger.error('Get transactions error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch transactions' });
  }
});

module.exports = router;
