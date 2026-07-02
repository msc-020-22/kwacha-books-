const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');
const Decimal = require('decimal.js');
const moment = require('moment-timezone');

// In-memory data storage
const customers = new Map();
const invoices = new Map();
const invoiceItems = new Map();
const paymentReceipts = new Map();

// Constants
const VAT_RATE = 0.16; // 16% VAT for Malawi
const INVOICE_PREFIX = 'INV';

let invoiceCounter = 1000;

// Create Customer
router.post('/customers', authMiddleware, (req, res) => {
  try {
    const { name, email, phone, address, city, taxId, paymentTerms, creditLimit } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email required'
      });
    }

    const customerId = uuidv4();
    const customer = {
      id: customerId,
      name,
      email,
      phone,
      address,
      city,
      taxId,
      paymentTerms: paymentTerms || 'NET30',
      creditLimit: creditLimit || 0,
      balance: 0,
      createdAt: new Date(),
      createdBy: req.user.id
    };

    customers.set(customerId, customer);
    logger.info('Customer created', { customerId, name });

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer
    });
  } catch (error) {
    logger.error('Create customer error', error);
    res.status(500).json({ success: false, message: 'Failed to create customer' });
  }
});

// Get Customers
router.get('/customers', authMiddleware, (req, res) => {
  try {
    const customersList = Array.from(customers.values());
    res.json({
      success: true,
      data: customersList,
      count: customersList.length
    });
  } catch (error) {
    logger.error('Get customers error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customers' });
  }
});

// Get Customer
router.get('/customers/:id', authMiddleware, (req, res) => {
  try {
    const customer = customers.get(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }
    res.json({ success: true, data: customer });
  } catch (error) {
    logger.error('Get customer error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customer' });
  }
});

// Create Invoice
router.post('/invoices', authMiddleware, (req, res) => {
  try {
    const { customerId, items, notes, dueDate } = req.body;

    if (!customerId || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Customer and items required'
      });
    }

    const customer = customers.get(customerId);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }

    const invoiceId = uuidv4();
    const invoiceNumber = `${INVOICE_PREFIX}-${++invoiceCounter}`;
    const invoiceDate = new Date();

    // Calculate totals
    let subtotal = new Decimal(0);
    const invoiceItemIds = [];

    items.forEach(item => {
      const itemId = uuidv4();
      const unitPrice = new Decimal(item.unitPrice);
      const quantity = new Decimal(item.quantity);
      const lineTotal = unitPrice.times(quantity);

      invoiceItems.set(itemId, {
        id: itemId,
        invoiceId,
        description: item.description,
        quantity: quantity.toNumber(),
        unitPrice: unitPrice.toNumber(),
        lineTotal: lineTotal.toNumber(),
        taxRate: item.taxRate || VAT_RATE,
        createdAt: new Date()
      });

      invoiceItemIds.push(itemId);
      subtotal = subtotal.plus(lineTotal);
    });

    const taxAmount = subtotal.times(new Decimal(VAT_RATE));
    const totalAmount = subtotal.plus(taxAmount);

    const invoice = {
      id: invoiceId,
      invoiceNumber,
      customerId,
      customerName: customer.name,
      invoiceDate,
      dueDate: dueDate || moment().add(30, 'days').toDate(),
      subtotal: subtotal.toNumber(),
      taxAmount: taxAmount.toNumber(),
      totalAmount: totalAmount.toNumber(),
      status: 'draft',
      notes,
      itemCount: items.length,
      createdBy: req.user.id,
      createdAt: new Date()
    };

    invoices.set(invoiceId, invoice);
    customer.balance = new Decimal(customer.balance).plus(totalAmount).toNumber();

    logger.info('Invoice created', { invoiceId, invoiceNumber, customerId });

    res.status(201).json({
      success: true,
      message: 'Invoice created successfully',
      data: invoice
    });
  } catch (error) {
    logger.error('Create invoice error', error);
    res.status(500).json({ success: false, message: 'Failed to create invoice' });
  }
});

// Get Invoices
router.get('/invoices', authMiddleware, (req, res) => {
  try {
    const { customerId, status } = req.query;
    let invoicesList = Array.from(invoices.values());

    if (customerId) invoicesList = invoicesList.filter(i => i.customerId === customerId);
    if (status) invoicesList = invoicesList.filter(i => i.status === status);

    invoicesList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      data: invoicesList,
      count: invoicesList.length
    });
  } catch (error) {
    logger.error('Get invoices error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch invoices' });
  }
});

// Get Invoice
router.get('/invoices/:id', authMiddleware, (req, res) => {
  try {
    const invoice = invoices.get(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }

    const items = Array.from(invoiceItems.values())
      .filter(item => item.invoiceId === req.params.id);

    const payments = Array.from(paymentReceipts.values())
      .filter(p => p.invoiceId === req.params.id);

    res.json({
      success: true,
      data: {
        ...invoice,
        items,
        payments
      }
    });
  } catch (error) {
    logger.error('Get invoice error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch invoice' });
  }
});

// Send Invoice
router.post('/invoices/:id/send', authMiddleware, (req, res) => {
  try {
    const invoice = invoices.get(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }

    invoice.status = 'sent';
    invoice.sentAt = new Date();
    invoice.sentBy = req.user.id;

    logger.info('Invoice sent', { invoiceId: req.params.id });

    res.json({
      success: true,
      message: 'Invoice sent successfully',
      data: invoice
    });
  } catch (error) {
    logger.error('Send invoice error', error);
    res.status(500).json({ success: false, message: 'Failed to send invoice' });
  }
});

// Record Payment
router.post('/invoices/:id/payment', authMiddleware, (req, res) => {
  try {
    const { amount, paymentMethod, reference } = req.body;
    const invoice = invoices.get(req.params.id);

    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }

    if (!amount) {
      return res.status(400).json({ success: false, message: 'Amount required' });
    }

    const paymentId = uuidv4();
    const payment = {
      id: paymentId,
      invoiceId: req.params.id,
      amount: new Decimal(amount).toNumber(),
      paymentMethod: paymentMethod || 'cash',
      reference,
      paymentDate: new Date(),
      recordedBy: req.user.id,
      createdAt: new Date()
    };

    paymentReceipts.set(paymentId, payment);

    // Update invoice status
    const totalPayments = Array.from(paymentReceipts.values())
      .filter(p => p.invoiceId === req.params.id)
      .reduce((sum, p) => sum + p.amount, 0);

    if (totalPayments >= invoice.totalAmount) {
      invoice.status = 'paid';
      invoice.paidAt = new Date();
    } else if (totalPayments > 0) {
      invoice.status = 'partial';
    }

    const customer = customers.get(invoice.customerId);
    if (customer) {
      customer.balance = new Decimal(customer.balance).minus(new Decimal(amount)).toNumber();
    }

    logger.info('Payment recorded', { invoiceId: req.params.id, paymentId });

    res.status(201).json({
      success: true,
      message: 'Payment recorded successfully',
      data: payment
    });
  } catch (error) {
    logger.error('Record payment error', error);
    res.status(500).json({ success: false, message: 'Failed to record payment' });
  }
});

module.exports = router;
