import { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, categories: 0, users: 0 });
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const productsRes = await axios.get('/api/products');
      const categoriesRes = await axios.get('/api/categories');
      const usersRes = await axios.get('/api/auth/profile');
      setStats({ products: productsRes.data.length, categories: categoriesRes.data.length, users: 1 });
      setRecentProducts(productsRes.data.slice(0, 5));
    };
    fetchData().catch(console.error);
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Dashboard</h4>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <div className="text-muted">Total Products</div>
            <h2>{stats.products}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <div className="text-muted">Total Categories</div>
            <h2>{stats.categories}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <div className="text-muted">Current User</div>
            <h2>{stats.users}</h2>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">Recent Products</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.productName}</td>
                  <td>{product.categoryId?.categoryName || 'N/A'}</td>
                  <td>₹{product.price.toFixed(2)}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
