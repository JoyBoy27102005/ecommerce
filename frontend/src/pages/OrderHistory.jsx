import { useEffect, useState } from 'react';
import { getMyOrders } from '../api/orders';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getMyOrders();
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to load orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="text-center py-5"><span>Loading...</span></div>;

  if (orders.length === 0) {
    return <div className="alert alert-info">No orders yet</div>;
  }

  return (
    <div>
      <h3 className="mb-4">Order History</h3>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Items</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td><code>{order._id.slice(0, 8)}</code></td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="fw-bold">${order.totalAmount.toFixed(2)}</td>
                <td>
                  <span className={`badge bg-${getStatusColor(order.orderStatus)}`}>
                    {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                  </span>
                </td>
                <td>{order.items.length} item(s)</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary" data-bs-toggle="collapse" data-bs-target={`#order-${order._id}`}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.map((order) => (
        <div key={order._id} id={`order-${order._id}`} className="collapse mt-3 card">
          <div className="card-body">
            <h5>Items in this order:</h5>
            <ul className="list-group">
              {order.items.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-1"><strong>{item.productName}</strong></p>
                    <small className="text-muted">Qty: {item.quantity} × ${item.price.toFixed(2)}</small>
                  </div>
                  <span className="fw-bold">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <p><strong>Shipping Address:</strong> {order.shippingAddress}</p>
              <p><strong>Payment Method:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit Card'}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'processing':
      return 'info';
    case 'shipped':
      return 'primary';
    case 'delivered':
      return 'success';
    default:
      return 'secondary';
  }
};

export default OrderHistory;
