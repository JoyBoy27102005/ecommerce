import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [image, setImage] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);

  const fetchCategories = async () => {
    const { data } = await axios.get('/api/categories');
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories().catch(console.error);
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('categoryName', categoryName);
      if (image) formData.append('image', image);

      if (editingCategory) {
        const { data } = await axios.put(`/api/categories/${editingCategory._id}`, formData);
        toast.success('Category updated');
        setCategories(categories.map((cat) => (cat._id === data._id ? data : cat)));
      } else {
        const { data } = await axios.post('/api/categories', formData);
        toast.success('Category created');
        setCategories([data, ...categories]);
      }

      setCategoryName('');
      setImage(null);
      setEditingCategory(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not save category');
    }
  };

  const editCategory = (category) => {
    setEditingCategory(category);
    setCategoryName(category.categoryName);
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    await axios.delete(`/api/categories/${id}`);
    setCategories(categories.filter((cat) => cat._id !== id));
    toast.success('Category removed');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Manage Categories</h4>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form onSubmit={submitHandler}>
            <div className="row g-3">
              <div className="col-md-5">
                <label className="form-label">Category name</label>
                <input value={categoryName} onChange={(e) => setCategoryName(e.target.value)} className="form-control" required />
              </div>
              <div className="col-md-5">
                <label className="form-label">Image</label>
                <input type="file" className="form-control" onChange={(e) => setImage(e.target.files[0])} />
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100" type="submit">
                  {editingCategory ? 'Update' : 'Add'} Category
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">Category List</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Image</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td>{category.categoryName}</td>
                  <td>
                    {category.image ? (
                      <img src={category.image} alt={category.categoryName} className="img-fluid" style={{ width: 64, height: 64 }} />
                    ) : (
                      'No image'
                    )}
                  </td>
                  <td>{new Date(category.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => editCategory(category)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteCategory(category._id)}>
                      Delete
                    </button>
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

export default ManageCategories;
