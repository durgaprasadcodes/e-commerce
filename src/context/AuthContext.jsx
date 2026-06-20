import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const registerUser = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = users.some((u) => u.email === email);

    if (userExists) {
      throw new Error('User with this email already exists.');
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // Note: In a production app, password hashing is required.
      joinedDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Automatically log in the user after successful registration
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const loginUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error('Invalid email or password.');
    }

    localStorage.setItem('currentUser', JSON.stringify(foundUser));
    setUser(foundUser);
    return foundUser;
  };

  const logoutUser = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, registerUser, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
