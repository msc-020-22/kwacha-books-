const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');
const Decimal = require('decimal.js');

// In-memory data storage
const chartOfAccounts = new Map();
const generalLedger = new Map();
const journalEntries = new Map();

// Initialize default chart of accounts
const initializeChartOfAccounts = () => {
  const defaultAccounts = [
    { code: '1000', name: 'Cash', type: 'Asset', category: 'Current Asset', balance: 0 },
    { code: '1010', name: 'Bank Account', type: 'Asset', category: 'Current Asset', balance: 0 },
    { code: '1100', name: 'Accounts Receivable', type: 'Asset', category: 'Current Asset', balance: 0 },
    { code: '1200', name: 'Inventory', type: 'Asset', category: 'Current Asset', balance: 0 },
    { code: '2000', name: 'Accounts Payable', type: 'Liability', category: 'Current Liability', balance: 0 },
    { code: '2100', name: 'VAT Payable', type: 'Liability', category: 'Current Liability', balance: 0 },
    { code: '3000', name: 'Owner Equity', type: 'Equity', category: 'Equity', balance: 0 },
    { code: '4000', name: 'Sales Revenue', type: 'Revenue', category: 'Operating Revenue', balance: 0 },
    { code: '4100', name: 'Service Revenue', type: 'Revenue', category: 'Operating Revenue', balance: 0 },
    { code: '5000', name: 'Cost of Goods Sold', type: 'Expense', category: 'Cost of Sales', balance: 0 },
    { code: '5100', name: 'Salaries Expense', type: 'Expense', category: 'Operating Expense', balance: 0 },
    { code: '5200', name: 'Rent Expense', type: 'Expense', category: 'Operating Expense', balance: 0 },
    { code: '5300', name: 'Utilities Expense', type: 'Expense', category: 'Operating Expense', balance: 0 },
    { code: '5400', name: 'Office Supplies', type: 'Expense', category: 'Operating Expense', balance: 0 }
  ];

  defaultAccounts.forEach(account => {
    chartOfAccounts.set(account.code, {
      id: uuidv4(),
      ...account,
      createdAt: new Date()
    });
  });
};

initializeChartOfAccounts();

// Get Chart of Accounts
router.get('/chart-of-accounts', authMiddleware, (req, res) => {
  try {
    const accounts = Array.from(chartOfAccounts.values());
    res.json({
      success: true,
      data: accounts,
      count: accounts.length
    });
  } catch (error) {
    logger.error('Get COA error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch accounts' });
  }
});

// Get Account by Code
router.get('/chart-of-accounts/:code', authMiddleware, (req, res) => {
  try {
    const account = chartOfAccounts.get(req.params.code);
    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }
    res.json({ success: true, data: account });
  } catch (error) {
    logger.error('Get account error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch account' });
  }
});

// Create Journal Entry
router.post('/journal-entries', authMiddleware, (req, res) => {
  try {
    const { description, entries, entryDate } = req.body;

    if (!description || !entries || entries.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Description and entries required'
      });
    }

    // Validate double-entry bookkeeping
    let totalDebit = new Decimal(0);
    let totalCredit = new Decimal(0);

    entries.forEach(entry => {
      if (entry.debit) totalDebit = totalDebit.plus(new Decimal(entry.debit));
      if (entry.credit) totalCredit = totalCredit.plus(new Decimal(entry.credit));
    });

    if (totalDebit.toNumber() !== totalCredit.toNumber()) {
      return res.status(400).json({
        success: false,
        message: 'Debits must equal credits',
        totalDebit: totalDebit.toNumber(),
        totalCredit: totalCredit.toNumber()
      });
    }

    const journalEntryId = uuidv4();
    const journalEntry = {
      id: journalEntryId,
      description,
      entryDate: entryDate || new Date(),
      totalDebit: totalDebit.toNumber(),
      totalCredit: totalCredit.toNumber(),
      status: 'posted',
      createdBy: req.user.id,
      entries: entries.map(e => ({
        accountCode: e.accountCode,
        debit: e.debit ? new Decimal(e.debit).toNumber() : 0,
        credit: e.credit ? new Decimal(e.credit).toNumber() : 0
      })),
      createdAt: new Date()
    };

    journalEntries.set(journalEntryId, journalEntry);

    // Update general ledger
    entries.forEach(entry => {
      const account = chartOfAccounts.get(entry.accountCode);
      if (account) {
        if (entry.debit) {
          account.balance = new Decimal(account.balance).plus(new Decimal(entry.debit)).toNumber();
        }
        if (entry.credit) {
          account.balance = new Decimal(account.balance).minus(new Decimal(entry.credit)).toNumber();
        }
      }

      generalLedger.set(uuidv4(), {
        accountCode: entry.accountCode,
        journalEntryId,
        debit: entry.debit ? new Decimal(entry.debit).toNumber() : 0,
        credit: entry.credit ? new Decimal(entry.credit).toNumber() : 0,
        transactionDate: entryDate || new Date(),
        createdAt: new Date()
      });
    });

    logger.info('Journal entry created', { journalEntryId });

    res.status(201).json({
      success: true,
      message: 'Journal entry created successfully',
      data: journalEntry
    });
  } catch (error) {
    logger.error('Create journal entry error', error);
    res.status(500).json({ success: false, message: 'Failed to create journal entry' });
  }
});

// Get Journal Entries
router.get('/journal-entries', authMiddleware, (req, res) => {
  try {
    const entries = Array.from(journalEntries.values())
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      data: entries,
      count: entries.length
    });
  } catch (error) {
    logger.error('Get journal entries error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch journal entries' });
  }
});

// Get General Ledger
router.get('/ledger', authMiddleware, (req, res) => {
  try {
    const { accountCode } = req.query;
    let ledger = Array.from(generalLedger.values());

    if (accountCode) {
      ledger = ledger.filter(l => l.accountCode === accountCode);
    }

    ledger.sort((a, b) => new Date(a.transactionDate) - new Date(b.transactionDate));

    res.json({
      success: true,
      data: ledger,
      count: ledger.length
    });
  } catch (error) {
    logger.error('Get ledger error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch ledger' });
  }
});

// Get Financial Statements
router.get('/financial-statements', authMiddleware, (req, res) => {
  try {
    const assets = Array.from(chartOfAccounts.values())
      .filter(a => a.type === 'Asset')
      .reduce((sum, a) => sum + (a.balance || 0), 0);

    const liabilities = Array.from(chartOfAccounts.values())
      .filter(a => a.type === 'Liability')
      .reduce((sum, a) => sum + (a.balance || 0), 0);

    const equity = Array.from(chartOfAccounts.values())
      .filter(a => a.type === 'Equity')
      .reduce((sum, a) => sum + (a.balance || 0), 0);

    const revenue = Array.from(chartOfAccounts.values())
      .filter(a => a.type === 'Revenue')
      .reduce((sum, a) => sum + (a.balance || 0), 0);

    const expenses = Array.from(chartOfAccounts.values())
      .filter(a => a.type === 'Expense')
      .reduce((sum, a) => sum + (a.balance || 0), 0);

    res.json({
      success: true,
      data: {
        balanceSheet: {
          assets,
          liabilities,
          equity,
          totalLiabilitiesEquity: liabilities + equity
        },
        incomeStatement: {
          revenue,
          expenses,
          netIncome: revenue - expenses
        }
      }
    });
  } catch (error) {
    logger.error('Get financial statements error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch financial statements' });
  }
});

module.exports = router;
