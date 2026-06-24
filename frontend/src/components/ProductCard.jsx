import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    try {
      setLoading(true);
      await addItem(product._id, 1);
      toast.success('Added to cart');
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card h-100 shadow-sm product-card">
      <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
        {product.image ? (
          <img src={product.image} alt={product.productName} className="card-img-top w-100 h-100" style={{ objectFit: 'cover' }} />
        ) : (
          <div className="w-100 h-100 bg-light d-flex align-items-center justify-content-center text-muted">No image</div>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate">{product.productName}</h6>
        <p className="card-text small text-muted mb-2">{product.categoryId?.categoryName || 'N/A'}</p>
        <p className="card-text text-truncate small" title={product.description}>{product.description}</p>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="h5 mb-0 text-primary">₹{product.price.toFixed(2)}</span>
            <span className="badge bg-warning text-dark">{product.stock} in stock</span>
          </div>
          <div className="d-grid gap-2">
            <button className="btn btn-sm btn-outline-primary" disabled={loading || product.stock === 0} onClick={handleAddToCart}>
              {loading ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <Link to={`/product/${product._id}`} className="btn btn-sm btn-light">View Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
