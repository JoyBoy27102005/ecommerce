import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const Layout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container-fluid">
      <div className="row bg-white shadow-sm">
        <div className="col-12">
          <nav className="navbar navbar-expand-lg navbar-light px-4 py-3">
            <a className="navbar-brand" href="/dashboard">E-Store Admin</a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/products">Products</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/categories">Categories</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/orders">Orders</NavLink>
                </li>
              </ul>
              <div className="d-flex align-items-center">
                <span className="me-3">{user?.name}</span>
                <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
              </div>
            </div>
          </nav>
        </div>
      </div>
      <div className="row mt-4 px-4">
        <div className="col-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
