const express = require('express');
const multer = require('multer');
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
    const categories = await Category.find({}).sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    next(error);
  }
});

router.post('/', protect, admin, upload.single('image'), async (req, res, next) => {
  try {
    const { categoryName } = req.body;
    const category = new Category({
      categoryName,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });
    const createdCategory = await category.save();
    res.status(201).json(createdCategory);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, admin, upload.single('image'), async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404);
      return next(new Error('Category not found'));
    }

    category.categoryName = req.body.categoryName || category.categoryName;
    if (req.file) {
      category.image = `/uploads/${req.file.filename}`;
    }

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404);
      return next(new Error('Category not found'));
    }
    await category.remove();
    res.json({ message: 'Category removed' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
