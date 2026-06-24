import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Forgot Password States
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const navigate = useNavigate();
  const { login } = useAuth();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await login({ email, password });

      toast.success('Logged in successfully');

      navigate('/dashboard');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Login failed'
      );
    }
  };

  const sendOTP = async () => {
    try {
      await axios.post('/api/auth/forgot-password', {
        email: resetEmail
      });

      toast.success('OTP sent to your email');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to send OTP'
      );
    }
  };

  const resetPassword = async () => {
    try {
      await axios.post('/api/auth/reset-password', {
        email: resetEmail,
        otp,
        newPassword
      });

      toast.success('Password reset successful');

      setShowForgot(false);

      setResetEmail('');
      setOtp('');
      setNewPassword('');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Password reset failed'
      );
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div
          className="card shadow-sm p-4"
          style={{ width: '420px' }}
        >
          <h3 className="mb-4">Login</h3>

          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label">
                Email address
              </label>

              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Login
            </button>
          </form>

          <p className="mt-3 text-center">
            Need an account?{' '}
            <Link to="/register">Register</Link>
          </p>

          <p className="text-center">
            <button
              type="button"
              className="btn btn-link"
              onClick={() => setShowForgot(true)}
            >
              Forgot Password?
            </button>
          </p>
        </div>
      </div>

      {showForgot && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 9999
          }}
        >
          <div
            className="card p-4 shadow"
            style={{ width: '400px' }}
          >
            <h4 className="mb-3">
              Reset Password
            </h4>

            <div className="mb-2">
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={resetEmail}
                onChange={(e) =>
                  setResetEmail(e.target.value)
                }
              />
            </div>

            <button
              className="btn btn-primary mb-3"
              onClick={sendOTP}
            >
              Send OTP
            </button>

            <div className="mb-2">
              <input
                className="form-control"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value)
                }
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
              />
            </div>

            <button
              className="btn btn-success mb-2"
              onClick={resetPassword}
            >
              Reset Password
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => setShowForgot(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;