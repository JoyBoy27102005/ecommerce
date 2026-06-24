import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { placeOrder } from '../api/orders';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, updateItem, removeItem, clear, getTotalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formState, setFormState] = useState({ shippingAddress: '', paymentMethod: 'cod' });

  const handlePlaceOrder = async () => {
    if (!formState.shippingAddress.trim()) {
      toast.error('Please enter shipping address');
      return;
    }

    try {
      setPlacing(true);
      await placeOrder(formState.shippingAddress, formState.paymentMethod);
      toast.success('Order placed successfully');
      await clear();
      navigate('/orders');
    } catch (error) {
      toast.error('Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="alert alert-info text-center py-5">
            <h4>Your cart is empty</h4>
            <p className="mb-3">Add some products to get started!</p>
            <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-md-8">
        <div className="card shadow-sm">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5>Shopping Cart ({cart.items.length} items)</h5>
            <button className="btn btn-sm btn-outline-danger" onClick={clear}>Clear Cart</button>
          </div>
          <div className="card-body p-0">
            <table className="table mb-0">
              <thead>
                <tr className="border-bottom">
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <tr key={item.productId._id} className="border-bottom">
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        {item.productId.image && <img src={item.productId.image} alt={item.productId.productName} style={{ width: 50, height: 50, objectFit: 'cover' }} className="rounded" />}
                        <div>
                          <p className="mb-0 fw-bold">{item.productId.productName}</p>
                          <small className="text-muted">{item.productId.categoryId?.categoryName}</small>
                        </div>
                      </div>
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <div className="input-group" style={{ width: '80px' }}>
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => updateItem(item.productId._id, item.quantity - 1)}>-</button>
                        <input type="number" className="form-control form-control-sm text-center" value={item.quantity} readOnly />
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => updateItem(item.productId._id, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td className="fw-bold">${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(item.productId._id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
          <div className="card-header">Order Summary</div>
          <div className="card-body">
            <div className="d-flex justify-content-between mb-3">
              <span>Subtotal:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-4">
              <strong>Total:</strong>
              <strong className="h5">${getTotalPrice().toFixed(2)}</strong>
            </div>

            {!showCheckout ? (
              <button className="btn btn-primary w-100" onClick={() => setShowCheckout(true)}>Proceed to Checkout</button>
            ) : (
              <div>
                <div className="mb-3">
                  <label className="form-label">Shipping Address</label>
                  <textarea className="form-control" rows="3" value={formState.shippingAddress} onChange={(e) => setFormState({ ...formState, shippingAddress: e.target.value })} placeholder="Enter your address..."></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Payment Method</label>
                  <select className="form-select" value={formState.paymentMethod} onChange={(e) => setFormState({ ...formState, paymentMethod: e.target.value })}>
                    <option value="cod">Cash on Delivery</option>
                    <option value="card">Credit Card</option>
                  </select>
                </div>
                <button className="btn btn-success w-100 mb-2" disabled={placing} onClick={handlePlaceOrder}>
                  {placing ? 'Placing Order...' : 'Place Order'}
                </button>
                <button className="btn btn-outline-secondary w-100" onClick={() => setShowCheckout(false)}>Cancel</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
