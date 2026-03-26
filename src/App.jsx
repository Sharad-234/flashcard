import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Login from './components/Login';
import Notes from './components/Notes';
import FlashcardList from './components/FlashcardList';
import FlashcardForm from './components/FlashcardForm';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import DrivingLicense from './components/DrivingLicense';
import Loksewa from './components/Loksewa';
import Exam from './components/Exam';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [flashcards, setFlashcards] = useState([]);
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedFlashcards = localStorage.getItem('flashcards');
    if (savedFlashcards) {
      setFlashcards(JSON.parse(savedFlashcards));
    }
    
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    
    const savedUser = localStorage.getItem('username');
    if (savedUser) {
      setUsername(savedUser);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    localStorage.setItem('username', user);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    localStorage.removeItem('username');
    navigate('/');
  };

  const addFlashcard = (newCard) => {
    setFlashcards([...flashcards, { ...newCard, id: Date.now() }]);
  };

  const deleteFlashcard = (id) => {
    setFlashcards(flashcards.filter(card => card.id !== id));
  };

  const updateFlashcard = (id, updatedCard) => {
    setFlashcards(flashcards.map(card => 
      card.id === id ? { ...card, ...updatedCard } : card
    ));
  };

  const addNote = (newNote) => {
    setNotes([{ ...newNote, id: Date.now() }, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) {
      return <Navigate to="/" replace />;
    }
    return children;
  };

  const showFooter = !isLoggedIn || location.pathname === '/dashboard';

  return (
    <div className="app">
      {/* Animated Background Orbs */}
      <div className="background-container">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <Navbar isLoggedIn={isLoggedIn} username={username} onLogout={handleLogout} />
      
      <div className="app-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              !isLoggedIn ? (
                <PageTransition>
                  <div className="login-container-main">
                    <div className="welcome-card">
                      <h1>📚 Welcome to Flashcard Learning App</h1>
                      <p>Sign in to start creating and reviewing flashcards</p>
                      <Login onLogin={handleLogin} />
                    </div>
                  </div>
                </PageTransition>
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <PageTransition>
                  <Dashboard flashcards={flashcards} notes={notes} />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/create" element={
              <ProtectedRoute>
                <PageTransition>
                  <div className="create-page">
                    <FlashcardForm onAddFlashcard={addFlashcard} />
                  </div>
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/notes" element={
              <ProtectedRoute>
                <PageTransition>
                  <Notes 
                    notes={notes}
                    onAddNote={addNote}
                    onDeleteNote={deleteNote}
                  />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/saved-notes" element={
              <ProtectedRoute>
                <PageTransition>
                  <Notes 
                    notes={notes}
                    onDeleteNote={deleteNote}
                    viewOnly={true}
                  />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/review" element={
              <ProtectedRoute>
                <PageTransition>
                  <FlashcardList 
                    flashcards={flashcards} 
                    onDeleteFlashcard={deleteFlashcard}
                    onUpdateFlashcard={updateFlashcard}
                  />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/driving" element={
              <ProtectedRoute>
                <PageTransition>
                  <DrivingLicense />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/loksewa" element={
              <ProtectedRoute>
                <PageTransition>
                  <Loksewa />
                </PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/exam/:type" element={
              <ProtectedRoute>
                <PageTransition>
                  <Exam />
                </PageTransition>
              </ProtectedRoute>
            } />
          </Routes>
        </AnimatePresence>
      </div>
      
      {showFooter && <Footer />}
    </div>
  );
}

export default App;