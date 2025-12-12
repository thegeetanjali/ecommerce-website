import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in when app loads
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    if (isAuthenticated && currentUser) {
      setUser({
        isAuthenticated: true,
        email: currentUser.email,
        name: currentUser.name
      });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // In a real app, you would make an API call here
    // For demo purposes, we'll just check if both fields are filled
    if (email && password) {
      localStorage.setItem('isAuthenticated', 'true');
      setUser({ isAuthenticated: true, email });
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = async (userData) => {
    // In a real app, you would validate and send this data to your backend
    const { name, email, password } = userData;
    
    if (!name || !email || !password) {
      return { success: false, error: 'Please fill in all fields' };
    }

    // Check if user already exists (in a real app, this would be a backend check)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Email already registered' };
    }

    // In a real app, you would hash the password before saving
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      // In a real app, you would hash the password here
      password: password // This is just for demo - never store plain passwords in production!
    };

    // Save the new user (in a real app, this would be a backend API call)
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Log the user in after registration
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('currentUser', JSON.stringify({ email, name }));
    setUser({ isAuthenticated: true, email, name });

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

// Protected Route Component
export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      // Store the current location they were trying to access
      navigate('/login', { state: { from: window.location.pathname } });
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  return user ? children : null;
};

export default AuthContext;
