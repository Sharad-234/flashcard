import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './FlashcardForm.css';

function FlashcardForm({ onAddFlashcard }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!question.trim() || !answer.trim()) {
      setError('Both question and answer are required!');
      return;
    }
    
    onAddFlashcard({
      question: question.trim(),
      answer: answer.trim()
    });
    
    setQuestion('');
    setAnswer('');
    setError('');
  };

  return (
    <motion.div 
      className="flashcard-form"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 15 }}
    >
      <h2>✨ Create New Flashcard</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="question">📝 Question:</label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your question here..."
            rows="3"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="answer">💡 Answer:</label>
          <textarea
            id="answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter the answer here..."
            rows="3"
          />
        </div>
        
        {error && <div className="form-error">{error}</div>}
        
        <motion.button 
          type="submit" 
          className="submit-btn"
          whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(102, 126, 234, 0.4)" }}
          whileTap={{ scale: 0.95 }}
        >
          ➕ Add Flashcard
        </motion.button>
      </form>
    </motion.div>
  );
}

export default FlashcardForm;