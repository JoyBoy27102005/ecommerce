import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';

const Profile = () => {
  const { user, logout } = useAuth();
  const [formState, setFormState] = useState({ name: '', email: '' });

  useEffect(() => {
    if (user) {
      setFormState({ name: user.name, email: user.email });
    }
  }, [user]);

  const submitHandler = async (e) => {
    e.preventDefault();
    toast.info('Profile update not implemented in this demo');
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4>User Profile</h4>
        <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
      </div>
      <div className="card-body">
        <form onSubmit={submitHandler}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={formState.email} disabled />
          </div>
          <button type="submit" className="btn btn-primary">Save</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
