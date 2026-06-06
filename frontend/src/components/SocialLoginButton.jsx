import React from 'react';

export default function SocialLoginButton({ children, onClick }) {
  return (
    <button type="button" className="google-btn" onClick={onClick} aria-label="Continue with Google">
      <svg width="18" height="18" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.5 20H24v8.5h11.9C34.5 32.8 30.6 36 24 36c-7.3 0-13.2-5.9-13.2-13.2S16.7 9.6 24 9.6c3.6 0 6.1 1.4 7.5 2.6l5.1-5.1C34.6 4 29.8 2 24 2 12.4 2 3 11.4 3 23S12.4 44 24 44c11 0 20-8.1 20-21 0-1.4-.1-2.3-.5-3z" fill="#EA4335"/>
      </svg>
      <span>{children}</span>
    </button>
  );
}
