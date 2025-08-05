import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auction from './pages/Auction';
import Login from './pages/Login';

function App() {
  const [token, setToken] = useState(null);

  // Load token from localStorage on first render
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Save token to localStorage when it changes
  const handleSetToken = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  // Logout function (you can pass this to Header if needed)
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <Router>
      <Header token={token} onLogout={handleLogout} />
      <div className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/auction"
            element={
              token ? <Auction token={token} /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/login"
            element={<Login setToken={handleSetToken} />}
          />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
