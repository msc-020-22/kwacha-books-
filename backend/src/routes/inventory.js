const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');
const Decimal = require('decimal.js');

// In-memory data storage
const products = new Map();
const stockLevels = new Map();
const stockMovements = new Map();
const warehouses = new Map();

// Initialize default warehouse
const initializeWarehouses = () => {
  const mainWarehouse = {
    id: uuidv4(),
    name: 'Main Warehouse',
    location: 'Lilongwe',
    isActive: true,
    createdAt: new Date()
  };
  warehouses.set(mainWarehouse.id, mainWarehouse);
};

initializeWarehouses();

// Create Product
router.post('/products', authMiddleware, (req, res) => {
  try {
    const { name, sku, description, unitPrice, category, reorderLevel } = req.body;

    if (!name || !sku || !unitPrice) {
      return res.status(400).json({
        success: false,
        message: 'Name, SKU, and price required'
      });
    }

    // Check for duplicate SKU
    for (let product of products.values()) {
      if (product.sku === sku) {
        return res.status(409).json({
          success: false,
          message: 'SKU already exists'
        });
      }
    }

    const productId = uuidv4();
    const product = {
      id: productId,
      name,
      sku,
      description,
      unitPrice: new Decimal(unitPrice).toNumber(),
      category: category || 'General',
      reorderLevel: reorderLevel || 10,
      currentStock: 0,
      createdBy: req.user.id,
      createdAt: new Date()
    };

    products.set(productId, product);
    logger.info('Product created', { productId, sku, name });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    logger.error('Create product error', error);
    res.status(500).json({ success: false, message: 'Failed to create product' });
  }
});

// Get Products
router.get('/products', authMiddleware, (req, res) => {
  try {
    const { category, search } = req.query;
    let productsList = Array.from(products.values());

    if (category) {
      productsList = productsList.filter(p => p.category === category);
    }

    if (search) {
      productsList = productsList.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: productsList,
      count: productsList.length
    });
  } catch (error) {
    logger.error('Get products error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
});

// Get Stock Levels
router.get('/stock', authMiddleware, (req, res) => {
  try {
    const productsList = Array.from(products.values())
      .map(p => ({
        ...p,
        lowStock: p.currentStock < p.reorderLevel
      }));

    const lowStockItems = productsList.filter(p => p.lowStock);

    res.json({
      success: true,
      data: productsList,
      count: productsList.length,
      summary: {
        totalItems: productsList.length,
        lowStockItems: lowStockItems.length,
        lowStockProducts: lowStockItems
      }
    });
  } catch (error) {
    logger.error('Get stock error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch stock' });
  }
});

// Update Stock
router.post('/stock/:productId', authMiddleware, (req, res) => {
  try {
    const { quantity, movementType, notes } = req.body;
    const product = products.get(req.params.productId);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (!quantity || !movementType) {
      return res.status(400).json({
        success: false,
        message: 'Quantity and movement type required'
      });
    }

    const movementId = uuidv4();
    const movement = {
      id: movementId,
      productId: req.params.productId,
      movementType, // 'in' or 'out'
      quantity: parseInt(quantity),
      notes,
      recordedBy: req.user.id,
      createdAt: new Date()
    };

    stockMovements.set(movementId, movement);

    // Update product stock
    if (movementType === 'in') {
      product.currentStock += parseInt(quantity);
    } else if (movementType === 'out') {
      product.currentStock = Math.max(0, product.currentStock - parseInt(quantity));
    }

    logger.info('Stock updated', { productId: req.params.productId, movementType, quantity });

    res.json({
      success: true,
      message: 'Stock updated successfully',
      data: {
        product,
        movement
      }
    });
  } catch (error) {
    logger.error('Update stock error', error);
    res.status(500).json({ success: false, message: 'Failed to update stock' });
  }
});

// Get Warehouses
router.get('/warehouses', authMiddleware, (req, res) => {
  try {
    const warehousesList = Array.from(warehouses.values());
    res.json({
      success: true,
      data: warehousesList,
      count: warehousesList.length
    });
  } catch (error) {
    logger.error('Get warehouses error', error);
    res.status(500).json({ success: false, message: 'Failed to fetch warehouses' });
  }
});

module.exports = router;
