const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        productName: String,
        price: Number,
        quantity: Number
      }
    ],
    totalAmount: { type: Number, required: true },
    orderStatus: { type: String, default: 'pending', enum: ['pending', 'processing', 'shipped', 'delivered'] },
    shippingAddress: String,
    paymentMethod: { type: String, default: 'cod' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
