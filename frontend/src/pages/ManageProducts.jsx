import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formState, setFormState] = useState({
    productName: '',
    description: '',
    price: '',
    stock: '',
    categoryId: ''
  });
  const [image, setImage] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const productsRes = await axios.get('/api/products');
      const categoriesRes = await axios.get('/api/categories');
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    };
    loadData().catch(console.error);
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(formState).forEach(([key, value]) => formData.append(key, value));
    if (image) formData.append('image', image);

    try {
      if (editingProduct) {
        const { data } = await axios.put(`/api/products/${editingProduct._id}`, formData);
        setProducts(products.map((prod) => (prod._id === data._id ? data : prod)));
        toast.success('Product updated');
      } else {
        const { data } = await axios.post('/api/products', formData);
        setProducts([data, ...products]);
        toast.success('Product added');
      }

      setFormState({ productName: '', description: '', price: '', stock: '', categoryId: '' });
      setImage(null);
      setEditingProduct(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not save product');
    }
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    setFormState({
      productName: product.productName,
      description: product.description,
      price: product.price,
      stock: product.stock,
      categoryId: product.categoryId?._id || ''
    });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`);
    setProducts(products.filter((prod) => prod._id !== id));
    toast.success('Product deleted');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Manage Products</h4>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form onSubmit={submitHandler}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Product name</label>
                <input className="form-control" value={formState.productName} onChange={(e) => setFormState({ ...formState, productName: e.target.value })} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Category</label>
                <select className="form-select" value={formState.categoryId} onChange={(e) => setFormState({ ...formState, categoryId: e.target.value })} required>
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>{category.categoryName}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Price</label>
                <input type="number" step="0.01" className="form-control" value={formState.price} onChange={(e) => setFormState({ ...formState, price: e.target.value })} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Stock</label>
                <input type="number" className="form-control" value={formState.stock} onChange={(e) => setFormState({ ...formState, stock: e.target.value })} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Image</label>
                <input type="file" className="form-control" onChange={(e) => setImage(e.target.files[0])} />
              </div>
              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows="3" value={formState.description} onChange={(e) => setFormState({ ...formState, description: e.target.value })} required />
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-primary" type="submit">{editingProduct ? 'Update Product' : 'Add Product'}</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">Product List</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.productName}</td>
                  <td>{product.categoryId?.categoryName || 'N/A'}</td>
                  <td>₹{product.price.toFixed(2)}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => editProduct(product)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(product._id)}>Delete</button>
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

export default ManageProducts;
