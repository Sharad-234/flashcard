import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Navbar.css';

function Navbar({ isLoggedIn, username, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="nav-brand">
        <Link to="/" className="brand-link">
          📚 Flashcard App
        </Link>
      </div>
      
      {isLoggedIn && (
        <div className="nav-links">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link to="/dashboard" className="nav-link">📊 Dashboard</Link></motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link to="/create" className="nav-link">➕ Create</Link></motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link to="/notes" className="nav-link">📝 My Notes</Link></motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link to="/driving" className="nav-link driving-link">🚗 Driving License</Link></motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><Link to="/loksewa" className="nav-link loksewa-link">📖 Loksewa</Link></motion.div>
        </div>
      )}
      
      <div className="nav-user">
        {isLoggedIn ? (
          <div className="user-section">
            <span className="user-name">👤 {username}</span>
            <button onClick={handleLogout} className="logout-nav-btn">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/" className="login-link">Login</Link>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;