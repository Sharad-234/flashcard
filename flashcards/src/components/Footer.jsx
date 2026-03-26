import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a2632 0%, #2c3e50 100%)',
      color: 'white',
      padding: '40px 20px 20px 20px',
      marginTop: '50px',
      width: '100%',
      borderTop: '3px solid #667eea'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        textAlign: 'center'
      }}>
        <div>
          <h3 style={{ marginBottom: '15px', fontSize: '1.2rem' }}>📚 Flashcard Learning App</h3>
          <p style={{ color: '#bdc3c7', fontSize: '0.9rem' }}>Learn smarter with interactive flashcards</p>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '15px', fontSize: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '8px' }}>
              <a href="/dashboard" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Dashboard</a>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <a href="/create" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Create Flashcards</a>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <a href="/notes" style={{ color: '#bdc3c7', textDecoration: 'none' }}>My Notes</a>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <a href="/driving" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Driving License</a>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <a href="/loksewa" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Loksewa Preparation</a>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '15px', fontSize: '1rem' }}>Contact</h4>
          <p style={{ color: '#bdc3c7', margin: '5px 0', fontSize: '0.9rem' }}>📧 info@flashcardapp.com</p>
          <p style={{ color: '#bdc3c7', margin: '5px 0', fontSize: '0.9rem' }}>📞 +977-9809708961</p>
          <p style={{ color: '#bdc3c7', margin: '5px 0', fontSize: '0.9rem' }}>📍 Kathmandu, Nepal</p>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '15px', fontSize: '1rem' }}>Follow Us</h4>
          <div>
            <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '12px', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = '#bdc3c7'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
              </svg>
              Facebook
            </a>
            <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '12px', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = '#bdc3c7'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              X (Twitter)
            </a>
            <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '12px', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = '#bdc3c7'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </a>
            <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '12px', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = '#bdc3c7'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
        paddingTop: '20px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        color: '#bdc3c7',
        fontSize: '0.85rem'
      }}>
        <p>Copyright © {currentYear} | All Rights Reserved.</p>
        <p>Developed By Rakesh</p>
      </div>
    </div>
  );
}

export default Footer;