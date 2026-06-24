import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts, getCategories } from '../api/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          getAllProducts(),
          getCategories()
        ]);
        setProducts(productsRes.data.slice(0, 8));
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <div className="bg-primary text-white py-5 mb-5 rounded">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">Welcome to E-Store</h1>
          <p className="lead mb-4">Discover amazing products at unbeatable prices</p>
          <Link to="/shop" className="btn btn-light btn-lg">Shop Now</Link>
        </div>
      </div>

      <div className="mb-5">
        <h3 className="mb-4">Featured Categories</h3>
        <div className="row g-3">
          {categories.slice(0, 6).map((category) => (
            <div key={category._id} className="col-md-2">
              <Link to={`/shop?category=${category._id}`} className="text-decoration-none">
                <div className="card h-100 shadow-sm text-center">
                  {category.image ? (
                    <img src={category.image} alt={category.categoryName} className="card-img-top" style={{ height: '150px', objectFit: 'cover' }} />
                  ) : (
                    <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: '150px' }}>
                      <span className="text-muted">No image</span>
                    </div>
                  )}
                  <div className="card-body">
                    <p className="card-text fw-bold">{category.categoryName}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4">Featured Products</h3>
        {loading ? (
          <div className="text-center"><span>Loading...</span></div>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <div key={product._id} className="col-md-3 col-sm-6">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-4">
          <Link to="/shop" className="btn btn-primary btn-lg">View All Products</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
