const mongoose = require('mongoose');

const categorySchema = mongoose.Schema(
  {
    categoryName: { type: String, required: true, unique: true },
    image: { type: String, required: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
