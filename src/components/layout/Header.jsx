import React from 'react';

function Header() {
  return (
    <header className="app-header">
      <div>
        <strong>HR Workflow Designer</strong>{' '}
        <span style={{ fontSize: 12, opacity: 0.7 }}>— Prototype</span>
      </div>
      <span style={{ fontSize: 12, opacity: 0.7 }}>Vite + React + Redux + React Flow</span>
    </header>
  );
}

export default Header;
