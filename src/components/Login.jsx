import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookAnimation from './BookAnimation';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleLogin = () => {
    if (username.trim()) {
      setIsTransitioning(true);
      
      // Wait for book transition to complete (1.5s) before going to dashboard
      setTimeout(() => {
        onLogin(username.trim());
        setUsername('');
        setError('');
        setIsTransitioning(false);
      }, 1500);
    } else {
      setError('Please enter a username');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <>
      <motion.div 
        className="login-component"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isTransitioning ? 
          { 
            scale: [1, 2, 20], // Massive zoom
            y: [0, 50, 200], // Move book center screen effectively
            opacity: [1, 1, 0], // Fade to white dashboard
            filter: ['blur(0px)', 'blur(2px)', 'blur(10px)'],
          } 
          : 
          { opacity: 1, scale: 1 }
        }
        transition={isTransitioning ? { duration: 1.5, ease: "easeInOut" } : { type: 'spring', stiffness: 100, damping: 15 }}
        style={{ zIndex: isTransitioning ? 50 : 'auto', position: 'relative' }}
      >
        <BookAnimation />
        <motion.div 
          className="login-form-simple"
          animate={{ opacity: isTransitioning ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.input
            type="text"
            placeholder="Enter your username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            className="login-input-simple"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            whileFocus={{ scale: 1.02, boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.3)' }}
          />
          <motion.button 
            onClick={handleLogin} 
            className="login-btn-simple"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Learning 🚀
          </motion.button>
          {error && (
            <motion.div 
              className="login-error-simple"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring' }}
            >
              {error}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}

export default Login;