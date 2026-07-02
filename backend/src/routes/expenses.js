const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');
const Decimal = require('decimal.js');

// In-memory data storage
const expenses = new Map();
const expenseCategories = new Map();

// Initialize default expense categories
const initializeCategories = () => {
  const defaultCategories = [
    { name: 'Salaries & Wages', description: 'Employee salaries and wages', isDeductible: true },
    { name: 'Rent & Facilities', description: 'Office/shop rent and utilities', isDeductible: true },
    { name: 'Office Supplies', description: 'Stationery and office materials', isDeductible: true },
    { name: 'Utilities', description: 'Electricity, water, internet', isDeductible: true },
    { name: 'Meals & Entertainment', description: 'Business meals and entertainment', isDeductible: true },
    { name: 'Travel', description: 'Business travel expenses', isDeductible: true },
    { name: 'Equipment & Machinery', description: 'Business equipment purchases', isDeductible: true },
    { name: 'Marketing', description: 'Advertising and marketing expenses', isDeductible: true },
    { name: 'Professional Services', description: 'Legal, accounting, consulting fees', isDeductible: true },
    { name: 'Repairs & Maintenance', description: 'Equipment repairs and maintenance', isDeductible: true },
    { name: 'Insurance', description: 'Business insurance premiums', isDeductible: true },
    { name: 'Depreciation', description: 'Asset depreciation', isDeductible: true },
    { name: 'Personal Expenses', description: 'Personal items (non-deductible)', isDeductible: false }
  ];

  defaultCategories.forEach((cat, idx) => {
    expenseCategories.set(cat.name, {
      id: uuidv4(),
      ...cat,
      createdAt: new Date()
    });
  });
};

initializeCategories();

// Get Expense Categories
router.get('/categories', authMiddleware, (req, res) => {
  try {
    const categories = Array.from(expenseCategories.values());
    res.json({
      success: true,
      data: categories,
      count: categories.length
    });
  } catch (error) {
    logger.error('Get categories error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch categories' });
  }
});

// Create Expense
router.post('/', authMiddleware, (req, res) => {
  try {
    const { amount, category, vendor, expenseDate, description, paymentMethod, receipt } = req.body;

    if (!amount || !category) {
      return res.status(400).json({
        success: false,
        message: 'Amount and category required'
      });
    }

    const categoryObj = expenseCategories.get(category);
    if (!categoryObj) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category'
      });
    }

    const expenseId = uuidv4();
    const expense = {
      id: expenseId,
      amount: new Decimal(amount).toNumber(),
      category,
      vendor: vendor || 'Unknown',
      expenseDate: expenseDate || new Date(),
      description,
      paymentMethod: paymentMethod || 'cash',
      receipt,
      isTaxDeductible: categoryObj.isDeductible,
      status: 'draft',
      createdBy: req.user.id,
      createdAt: new Date()
    };

    expenses.set(expenseId, expense);
    logger.info('Expense created', { expenseId, category, amount });

    res.status(201).json({
      success: true,
      message: 'Expense recorded successfully',
      data: expense
    });
  } catch (error) {
    logger.error('Create expense error', error);
    res.status(500).json({ success: false, message: 'Failed to create expense' });
  }
});

// Get Expenses
router.get('/', authMiddleware, (req, res) => {
  try {
    const { category, startDate, endDate } = req.query;
    let expensesList = Array.from(expenses.values());

    if (category) {
      expensesList = expensesList.filter(e => e.category === category);
    }

    if (startDate || endDate) {
      expensesList = expensesList.filter(e => {
        const eDate = new Date(e.expenseDate);
        if (startDate && eDate < new Date(startDate)) return false;
        if (endDate && eDate > new Date(endDate)) return false;
        return true;
      });
    }

    expensesList.sort((a, b) => new Date(b.expenseDate) - new Date(a.expenseDate));

    const totalAmount = expensesList.reduce((sum, e) => sum + e.amount, 0);
    const deductibleAmount = expensesList
      .filter(e => e.isTaxDeductible)
      .reduce((sum, e) => sum + e.amount, 0);

    res.json({
      success: true,
      data: expensesList,
      count: expensesList.length,
      summary: {
        totalAmount,
        deductibleAmount,
        nonDeductibleAmount: totalAmount - deductibleAmount
      }
    });
  } catch (error) {
    logger.error('Get expenses error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch expenses' });
  }
});

// Get Expense
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const expense = expenses.get(req.params.id);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }
    res.json({ success: true, data: expense });
  } catch (error) {
    logger.error('Get expense error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch expense' });
  }
});

// Approve Expense
router.post('/:id/approve', authMiddleware, (req, res) => {
  try {
    const expense = expenses.get(req.params.id);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    expense.status = 'approved';
    expense.approvedBy = req.user.id;
    expense.approvedAt = new Date();

    logger.info('Expense approved', { expenseId: req.params.id });

    res.json({
      success: true,
      message: 'Expense approved successfully',
      data: expense
    });
  } catch (error) {
    logger.error('Approve expense error', error);
    res.status(500).json({ success: false, message: 'Failed to approve expense' });
  }
});

module.exports = router;
