import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="d-flex justify-content-center align-items-center min-vh-100">
    <div className="text-center">
      <h1 className="display-4">404</h1>
      <p className="lead">Page not found.</p>
      <Link to="/dashboard" className="btn btn-primary">Go to dashboard</Link>
    </div>
  </div>
);

export default NotFound;
