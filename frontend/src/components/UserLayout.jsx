import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const UserLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1 bg-light py-4">
        <div className="container-fluid px-4">
          <Outlet />
        </div>
      </main>
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-0">&copy; 2024 E-Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UserLayout;
