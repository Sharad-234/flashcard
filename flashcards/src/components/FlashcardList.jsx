// src/components/FlashcardList.jsx
import React from 'react';
import Flashcard from './Flashcard';
import { AnimatePresence } from 'framer-motion';
import './FlashcardList.css';

function FlashcardList({ flashcards, onDeleteFlashcard, onUpdateFlashcard }) {
  if (flashcards.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>No flashcards yet!</h3>
        <p>Create your first flashcard by clicking the Create button above.</p>
      </div>
    );
  }

  return (
    <div className="flashcard-list">
      <div className="stats">
        <span>📊 Total Cards: {flashcards.length}</span>
      </div>
      <div className="cards-grid">
        <AnimatePresence mode="popLayout">
          {flashcards.map(flashcard => (
            <Flashcard
              key={flashcard.id}
              flashcard={flashcard}
              onDelete={onDeleteFlashcard}
              onUpdate={onUpdateFlashcard}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default FlashcardList; // Make sure this export exists