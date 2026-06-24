const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/place', protect, async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;
    const cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
      res.status(400);
      return next(new Error('Cart is empty'));
    }

    let totalAmount = 0;
    const items = cart.items.map((item) => {
      const itemTotal = item.price * item.quantity;
      totalAmount += itemTotal;
      return {
        productId: item.productId._id,
        productName: item.productId.productName,
        price: item.price,
        quantity: item.quantity
      };
    });

    const order = new Order({
      userId: req.user._id,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod
    });

    await order.save();
    await Cart.findOneAndDelete({ userId: req.user._id });
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      return next(new Error('Order not found'));
    }

    if (order.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      return next(new Error('Not authorized'));
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
});

router.get('/', protect, admin, async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate('userId', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, admin, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      return next(new Error('Order not found'));
    }

    order.orderStatus = req.body.orderStatus || order.orderStatus;
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
