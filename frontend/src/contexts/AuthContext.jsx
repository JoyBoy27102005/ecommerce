import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('eStoreUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('eStoreUser', JSON.stringify(user));
    if (user?.token) {
      axios.defaults.headers.common.Authorization = `Bearer ${user.token}`;
    } else {
      delete axios.defaults.headers.common.Authorization;
    }
  }, [user]);

  const login = async (credentials) => {
    const response = await axios.post('/api/auth/login', credentials);
    setUser(response.data);
    return response.data;
  };

  const register = async (values) => {
    const response = await axios.post('/api/auth/register', values);
    setUser(response.data);
    return response.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eStoreUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
