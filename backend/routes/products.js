const express = require('express');
const multer = require('multer');
const Product = require('../models/Product');
const Category = require('../models/Category');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find({}).populate('categoryId', 'categoryName');
    res.json(products);
  } catch (error) {
    next(error);
  }
});

router.post('/', protect, admin, upload.single('image'), async (req, res, next) => {
  try {
    const { productName, description, price, stock, categoryId } = req.body;
    const category = await Category.findById(categoryId);
    if (!category) {
      res.status(400);
      return next(new Error('Invalid category'));
    }

    const product = new Product({
      productName,
      description,
      price,
      stock,
      categoryId,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, admin, upload.single('image'), async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    product.productName = req.body.productName || product.productName;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;
    product.stock = req.body.stock || product.stock;
    product.categoryId = req.body.categoryId || product.categoryId;
    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    }

    await product.save();

    const updatedProduct = await Product.findById(product._id)
    .populate('categoryId', 'categoryName');

    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }
    await product.remove();
    res.json({ message: 'Product removed' });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('categoryId', 'categoryName');
    if (product) {
      res.json(product);
    } else {
      res.status(404);
      next(new Error('Product not found'));
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;
