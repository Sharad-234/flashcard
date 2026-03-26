import React from 'react';
import './BookAnimation.css';

function BookAnimation() {
  return (
    <div className="book-container">
      <div className="book">
        <div className="book-back"></div>
        <div className="page page-1"></div>
        <div className="page page-2"></div>
        <div className="page page-3"></div>
        <div className="page page-4"></div>
        <div className="page page-5"></div>
        <div className="book-front"></div>
      </div>
    </div>
  );
}

export default BookAnimation;
