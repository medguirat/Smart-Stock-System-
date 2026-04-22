const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product');

// Get all sales
router.get('/', async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate('product', 'name price')
      .populate('soldBy', 'name');
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Record a sale
router.post('/', async (req, res) => {
  try {
    const product = await Product.findById(req.body.product);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.quantity < req.body.quantity) return res.status(400).json({ message: 'Insufficient stock' });

    const totalPrice = product.price * req.body.quantity;
    product.quantity -= req.body.quantity;
    await product.save();

    const sale = new Sale({
      product: req.body.product,
      quantity: req.body.quantity,
      totalPrice,
      soldBy: req.body.soldBy
    });
    await sale.save();
    res.status(201).json(sale);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Clear all sales
router.delete('/', async (req, res) => {
  try {
    await Sale.deleteMany({});
    res.json({ message: 'Sales history cleared' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;