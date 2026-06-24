import { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../api/orders';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to load orders:', error);
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdating(orderId);
      await updateOrderStatus(orderId, newStatus);
      setOrders(orders.map((order) => (order._id === orderId ? { ...order, orderStatus: newStatus } : order)));
      toast.success('Order status updated');
    } catch (error) {
      toast.error('Failed to update order');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return <div className="text-center py-5"><span>Loading...</span></div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Manage Orders</h4>
        <span className="badge bg-primary">{orders.length} total orders</span>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-0">
          <table className="table mb-0 table-hover">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td><code>{order._id.slice(0, 8)}</code></td>
                  <td>{order.userId?.name || 'Unknown'}</td>
                  <td className="fw-bold">${order.totalAmount.toFixed(2)}</td>
                  <td>
                    <span className={`badge bg-${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={order.orderStatus}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      disabled={updating === order._id}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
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

export default AdminOrders;
