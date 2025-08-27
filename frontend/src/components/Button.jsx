// client/src/components/Button.jsx
import React from 'react';

const Button = ({ children, onClick, type = 'button', disabled = false, className = '' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-neon ${disabled ? 'opacity-50 cursor-not-allowed !shadow-none' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;