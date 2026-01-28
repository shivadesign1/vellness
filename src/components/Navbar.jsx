import React from 'react';
import '../styles/variables.css';

const Navbar = () => {
  return (
    <nav style={{
      position: 'absolute',
      top: '2rem',
      left: '0',
      width: '100%',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '50px',
        padding: '0.75rem 2rem',
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        width: '90%',
        maxWidth: '1200px',
        justifyContent: 'flex-end'
      }}>
        {/* Placeholder for search bar if needed, or just spacers. Reference image shows whitespace on left, links on right. */}
        {/* We will push links to the right */}
        <div style={{ flex: 1 }}></div>

        {['explore', 'enquire', 'buy now'].map((item) => (
          <a key={item} href={`#${item.replace(' ', '')}`} style={{
            textDecoration: 'none',
            color: 'var(--color-text-main)',
            fontSize: '1.1rem',
            fontWeight: 500,
            textTransform: 'lowercase'
          }}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
