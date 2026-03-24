import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Exam.css';

function Exam() {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions, title, passingScore, timeLimit } = location.state || {};
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(timeLimit * 60);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(null);

  useEffect(() => {
    if (!questions) {
      navigate('/dashboard');
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [questions]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex) => {
    setAnswers({
      ...answers,
      [currentIndex]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmitExam = () => {
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        correctCount++;
      }
    });
    
    setScore(correctCount);
    setShowResults(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
    setScore(null);
    setTimeRemaining(timeLimit * 60);
  };

  const goBack = () => {
    navigate('/dashboard');
  };

  if (showResults && score !== null) {
    const percentage = ((score / questions.length) * 100).toFixed(1);
    const passed = score >= passingScore;
    
    return (
      <div className="exam-results">
        <div className={`results-card ${passed ? 'passed' : 'failed'}`}>
          <h1>{passed ? '🎉 बधाई छ! तपाईं पास हुनुभयो!' : '😔 तपाईं अनुत्तीर्ण हुनुभयो'}</h1>
          <div className="score-display">
            <div className="score-number">{score}</div>
            <div className="score-total">/ {questions.length}</div>
          </div>
          <div className="percentage">{percentage}%</div>
          <div className="passing-score">पास हुन आवश्यक: {passingScore} अंक</div>
          <div className="result-actions">
            <button onClick={handleRetry} className="retry-btn">🔄 पुनः प्रयास गर्नुहोस्</button>
            <button onClick={goBack} className="back-btn">🏠 ड्यासबोर्डमा फर्कनुहोस्</button>
          </div>
        </div>
      </div>
    );
  }

  if (!questions) {
    return <div className="exam-loading">Loading...</div>;
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="exam-container">
      <div className="exam-header">
        <h2>{title}</h2>
        <div className="exam-stats">
          <div className="timer">⏱️ समय बाँकी: {formatTime(timeRemaining)}</div>
          <div className="progress">📝 प्रगति: {currentIndex + 1}/{questions.length}</div>
          <div className="answered-count">✅ उत्तर दिइएको: {answeredCount}/{questions.length}</div>
        </div>
      </div>

      <div className="question-container">
        <div className="question-number">प्रश्न {currentIndex + 1} of {questions.length}</div>
        <div className="question-text">{currentQuestion.question}</div>
        <div className="options-list">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              className={`option-btn ${answers[currentIndex] === idx ? 'selected' : ''}`}
              onClick={() => handleAnswer(idx)}
            >
              {String.fromCharCode(65 + idx)}. {option}
            </button>
          ))}
        </div>
      </div>

      <div className="exam-navigation">
        <button onClick={handlePrevious} disabled={currentIndex === 0} className="nav-btn prev-btn">
          ⬅️ अघिल्लो
        </button>
        {currentIndex === questions.length - 1 ? (
          <button onClick={handleSubmitExam} className="submit-btn">
            📤 परीक्षा पेश गर्नुहोस्
          </button>
        ) : (
          <button onClick={handleNext} className="nav-btn next-btn">
            अर्को ➡️
          </button>
        )}
      </div>

      <div className="question-palette">
        <h3>प्रश्न प्यालेट</h3>
        <div className="palette-grid">
          {questions.map((_, idx) => (
            <button
              key={idx}
              className={`palette-btn ${answers[idx] !== undefined ? 'answered' : ''} ${currentIndex === idx ? 'current' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Exam;