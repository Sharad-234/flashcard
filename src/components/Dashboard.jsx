import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Dashboard.css';

function Dashboard({ flashcards, notes = [] }) {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);
  const totalCards = flashcards.length;
  const recentlyAdded = flashcards.slice(-5).reverse();

  useEffect(() => {
    // Small delay for smooth transition
    setTimeout(() => setShowContent(true), 100);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20
      }
    },
    hover: { 
      scale: 1.05,
      transition: { type: 'spring', stiffness: 300 }
    }
  };

  if (!showContent) {
    return null;
  }

  return (
    <motion.div 
      className="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="stats-grid" 
        variants={itemVariants}
      >
        <motion.div 
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">📚</div>
          <div className="stat-number">{totalCards}</div>
          <div className="stat-label">Total Flashcards</div>
        </motion.div>
        <motion.div 
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">✨</div>
          <div className="stat-number">{totalCards > 0 ? 'Ready' : 'Start'}</div>
          <div className="stat-label">To Review</div>
        </motion.div>
        <motion.div 
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
          onClick={() => navigate('/saved-notes')}
        >
          <div className="stat-icon">📝</div>
          <div className="stat-number">{notes.length}</div>
          <div className="stat-label">Saved Notes</div>
        </motion.div>
      </motion.div>

      <motion.div className="dashboard-actions" variants={itemVariants}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/create" className="action-btn create-btn">
            ➕ Create New Flashcard
          </Link>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/review" className="action-btn review-btn">
            🔄 Start Reviewing
          </Link>
        </motion.div>
      </motion.div>

      {totalCards > 0 && (
        <motion.div 
          className="recent-section"
          variants={itemVariants}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3>📋 Recently Added</h3>
          <div className="recent-list">
            {recentlyAdded.map((card, index) => (
              <motion.div 
                key={card.id} 
                className="recent-item"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02, boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
              >
                <div className="recent-question">❓ {card.question}</div>
                <div className="recent-answer">💡 {card.answer}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {totalCards === 0 && (
        <motion.div 
          className="empty-dashboard"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <motion.div 
            className="empty-icon"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              repeat: Infinity,
              duration: 2,
              repeatDelay: 3
            }}
          >
            🚀
          </motion.div>
          <h3>Get Started!</h3>
          <p>Create your first flashcard to begin learning</p>
          <Link to="/create" className="create-first-btn">
            Create First Flashcard
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Dashboard;