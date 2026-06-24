import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/products';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading } = useProductDetail(id);
  const { addItem } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    try {
      setAdding(true);
      await addItem(product._id, parseInt(quantity));
      toast.success('Added to cart');
      setQuantity(1);
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="text-center py-5"><span>Loading...</span></div>;
  if (!product) return <div className="alert alert-danger">Product not found</div>;

  return (
    <div className="row g-4">
      <div className="col-md-6">
        {product.image ? (
          <img src={product.image} alt={product.productName} className="img-fluid rounded border" />
        ) : (
          <div className="border rounded p-5 text-center text-muted bg-light">No image available</div>
        )}
      </div>
      <div className="col-md-6">
        <h1 className="mb-2">{product.productName}</h1>
        <p className="text-muted mb-3">Category: <strong>{product.categoryId?.categoryName || 'N/A'}</strong></p>
        
        <div className="mb-4">
          <h3 className="text-primary mb-2">₹{product.price.toFixed(2)}</h3>
          <p className="mb-1">
            <strong>Stock:</strong> {product.stock > 0 ? <span className="text-success">{product.stock} available</span> : <span className="text-danger">Out of stock</span>}
          </p>
          <p className="text-muted">
            <strong>Posted:</strong> {new Date(product.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="mb-4">
          <h5>Description</h5>
          <p>{product.description}</p>
        </div>

        {product.stock > 0 && (
          <div className="mb-4">
            <label className="form-label">Quantity</label>
            <div className="input-group" style={{ width: '150px' }}>
              <button className="btn btn-outline-secondary" type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <input type="number" className="form-control text-center" value={quantity} onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))} />
              <button className="btn btn-outline-secondary" type="button" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
            </div>
          </div>
        )}

        <div className="d-grid gap-2">
          <button 
            className="btn btn-primary btn-lg" 
            disabled={adding || product.stock === 0} 
            onClick={handleAddToCart}
          >
            {adding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

const useProductDetail = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { product, loading };
};

export default ProductDetails;
