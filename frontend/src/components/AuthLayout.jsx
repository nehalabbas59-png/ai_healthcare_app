import React from 'react';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-center">
      <div className="auth-card" role="main">
        <header style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
          <div className="logo" aria-hidden>
            <div className="icon">❤</div>
            <div>MediAI</div>
          </div>
        </header>
        <div style={{marginTop:8}}>{children}</div>
      </div>
    </div>
  );
}
