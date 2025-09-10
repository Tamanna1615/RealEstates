import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      setUser(stored ? JSON.parse(stored) : null);
    } catch {
      setUser(null);
    }
  }, []);

  const login = async (email, password) => {
    const adminEmail = 'admin@realestate.com';
    const adminPassword = 'admin123';
    
    if (email === adminEmail && password === adminPassword) {
      const userObj = { email, role: 'admin' };
      localStorage.setItem('user', JSON.stringify(userObj));
      setUser(userObj);
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

    if (foundUser) {
      const userObj = { email: foundUser.email, role: 'customer' };
      localStorage.setItem('user', JSON.stringify(userObj));
      setUser(userObj);
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const signup = async (email, password) => {
    const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (registeredUsers.find(u => u.email === email)) {
      throw new Error('User with this email already exists.');
    }
    
    const newUser = { email, password, role: 'customer' };
    const updatedUsers = [...registeredUsers, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    localStorage.setItem('user', JSON.stringify({ email, role: 'customer' }));
    setUser({ email, role: 'customer' });
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}