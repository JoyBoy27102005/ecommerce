import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext.jsx';

const Profile = () => {
  const { user, logout } = useAuth();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (user) {
      setFormState((prev) => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [user]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (
      formState.password &&
      formState.password !== formState.confirmPassword
    ) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      const { data } = await axios.put('/api/auth/profile', {
        name: formState.name,
        email: formState.email,
        password: formState.password
      });

      localStorage.setItem('eStoreUser', JSON.stringify(data));

      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Profile update failed'
      );
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4>User Profile</h4>
        <button className="btn btn-outline-secondary btn-sm" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="card-body">
        <form onSubmit={submitHandler}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={formState.name}
              onChange={(e) =>
                setFormState({ ...formState, name: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={formState.email}
              onChange={(e) =>
              setFormState({ ...formState, email: e.target.value})
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-control"
              value={formState.password}
              onChange={(e) =>
                setFormState({ ...formState, password: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              value={formState.confirmPassword}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  confirmPassword: e.target.value
                })
              }
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;