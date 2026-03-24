import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Flashcard.css';

function Flashcard({ flashcard, onDelete }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this flashcard?')) {
      onDelete(flashcard.id);
    }
  };

  return (
    <motion.div 
      className="flashcard-container"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <motion.div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`} 
        onClick={handleFlip}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      >
        <div className="flashcard-front">
          <div className="card-label">Question</div>
          <div className="card-content">{flashcard.question}</div>
          <div className="flip-hint">🔄 Click to flip</div>
        </div>
        <div className="flashcard-back">
          <div className="card-label">Answer</div>
          <div className="card-content">{flashcard.answer}</div>
          <div className="flip-hint">🔄 Click to flip back</div>
        </div>
      </motion.div>
      <motion.button 
        className="delete-card-btn" 
        onClick={handleDelete}
        whileHover={{ scale: 1.05, backgroundColor: '#f44336' }}
        whileTap={{ scale: 0.95 }}
      >
        🗑️ Delete Card
      </motion.button>
    </motion.div>
  );
}

export default Flashcard;