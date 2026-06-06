import React from 'react';

export default function GradientButton({ children, disabled, className = '', ...rest }) {
  return (
    <button className={`gradient-btn ${className}`} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
