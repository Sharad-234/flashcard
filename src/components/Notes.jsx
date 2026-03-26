import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Notes.css';

function Notes({ notes, onAddNote, onDeleteNote, viewOnly = false }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [selectedNote, setSelectedNote] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, etc).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Compress the image to save localStorage space (max ~800px width)
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to base64 JPEG format with 0.7 quality to save size safely
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setImage(dataUrl);
        setError('');
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) {
      setError('Please enter a title or note content.');
      return;
    }

    onAddNote({
      title: title.trim(),
      content: content.trim(),
      image,
      createdAt: new Date().toLocaleDateString()
    });

    setTitle('');
    setContent('');
    setImage(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Removed download functionality per user request

  return (
    <div className="notes-container">
      {viewOnly && (
        <h2 style={{ color: '#2563EB', textAlign: 'center', marginBottom: '30px' }}>📚 Study Your Saved Notes</h2>
      )}
      
      {!viewOnly && (
        <motion.div 
          className="notes-form-card component-glass"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
        <h2>✍️ Create a Note</h2>
        {error && <div className="notes-error">{error}</div>}
        
        <form onSubmit={handleSubmit} className="notes-form">
          <input 
            type="text" 
            placeholder="Note Title (optional)" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            className="notes-input"
          />
          <textarea 
            placeholder="Write your note down here..." 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            className="notes-textarea"
            rows="5"
          />
          
          <div className="notes-attachment">
            <label className="attachment-label">
              📸 Attach Photo
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload} 
                ref={fileInputRef}
                style={{ display: 'none' }}
              />
            </label>
            {image && (
              <div className="image-preview">
                <img src={image} alt="Preview" />
                <button type="button" onClick={() => setImage(null)} className="remove-image">❌</button>
              </div>
            )}
          </div>
          
          <button type="submit" className="notes-submit-btn">Save Note 💾</button>
        </form>
      </motion.div>
      )}

      <div className="notes-grid">
        <AnimatePresence>
          {(notes || []).map((note) => (
            <motion.div 
              key={note.id} 
              className="note-card component-glass"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              layout
              onClick={() => setSelectedNote(note)}
              style={{ cursor: 'pointer' }}
            >
              {note.title && <h3>{note.title}</h3>}
              <div className="note-card-date">{note.createdAt}</div>
              {note.content && <p className="note-card-content line-clamp">{note.content}</p>}
              
              {note.image && (
                <div className="note-card-image thumbnail">
                  <img src={note.image} alt="Note attachment thumbnail" />
                </div>
              )}
              
              <div className="note-actions">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }} 
                  className="note-delete-btn"
                >
                  🗑️ Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {(notes || []).length === 0 && (
        <div className="empty-notes">
          <p>You haven't written any notes yet!</p>
        </div>
      )}

      <AnimatePresence>
        {selectedNote && (
          <motion.div 
            className="note-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNote(null)}
          >
            <motion.div 
              className="note-modal-content"
              initial={{ y: 50, scale: 0.9, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="note-modal-close" 
                onClick={() => setSelectedNote(null)}
              >
                ✖
              </button>
              
              {selectedNote.title && <h2>{selectedNote.title}</h2>}
              <div className="note-modal-date">{selectedNote.createdAt}</div>
              
              {selectedNote.image && (
                <div className="note-modal-image">
                  <img src={selectedNote.image} alt="Note attachment full size" />
                </div>
              )}
              
              {selectedNote.content && (
                <div className="note-modal-text">
                  {selectedNote.content}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Notes;
