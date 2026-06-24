const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId');
    if (!cart) {
      return res.json({ items: [] });
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post('/add', protect, async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    let cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity, price: product.price });
    }

    await cart.save();

    cart = await Cart.findOne({
     userId: req.user._id
    }).populate('items.productId');

res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.put('/update/:productId', protect, async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      res.status(404);
      return next(new Error('Cart not found'));
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);
    if (itemIndex === -1) {
      res.status(404);
      return next(new Error('Product not in cart'));
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();

    cart = await Cart.findOne({
      userId: req.user._id
    }).populate('items.productId');

res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.delete('/remove/:productId', protect, async (req, res, next) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      res.status(404);
      return next(new Error('Cart not found'));
    }

    cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
    await cart.save();

    cart = await Cart.findOne({
      userId: req.user._id
    }).populate('items.productId');

res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.delete('/clear', protect, async (req, res, next) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user._id });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
