// AuthContext.js
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  const setAuthToken = (newToken) => {
    // Optional: store token in localStorage for persistence across sessions
    // if (newToken) {
    //   localStorage.setItem('authToken', newToken);
    // } else {
    //   localStorage.removeItem('authToken');
    // }
    setToken(newToken);
  };

  return (
    <AuthContext.Provider value={{ token, setAuthToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);