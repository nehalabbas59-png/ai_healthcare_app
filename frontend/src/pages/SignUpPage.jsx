import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import AuthInput from '../components/AuthInput';
import PasswordInput from '../components/PasswordInput';
import SocialLoginButton from '../components/SocialLoginButton';
import GradientButton from '../components/GradientButton';
import '../styles/auth.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validations = useMemo(() => ({
    length: password.length >= 8,
    upperLower: /(?=.*[a-z])(?=.*[A-Z])/.test(password),
    numberSpecial: /(?=.*[0-9])(?=.*[^A-Za-z0-9])/.test(password),
  }), [password]);

  const canSubmit = name.trim() && emailRegex.test(email) && validations.length && validations.upperLower && validations.numberSpecial && password === confirm && !loading;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    
    setLoading(true);
    setError('');
    
    try {
      await signUp({ name, email, password });
      navigate('/signin');
    } catch (err) {
      if (err.status === 409) {
        setError('This email is already registered. Try signing in instead.');
      } else {
        setError(err.message || 'Sign up failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="auth-title">Create your account</h1>
      <p className="auth-sub">Start your journey to better health with AI</p>

      {error && (
        <div style={{
          padding: '12px',
          marginBottom: '12px',
          backgroundColor: '#FEE2E2',
          color: '#991B1B',
          borderRadius: '8px',
          fontSize: '13px'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:12,marginTop:8}}>
        <AuthInput 
          label="Full Name" 
          id="name" 
          value={name} 
          onChange={(e)=>setName(e.target.value)} 
          placeholder="Enter your full name"
          disabled={loading}
        />
        <AuthInput 
          label="Email Address" 
          id="email" 
          value={email} 
          onChange={(e)=>setEmail(e.target.value)} 
          placeholder="Enter your email"
          disabled={loading}
        />
        <PasswordInput 
          label="Password" 
          id="password" 
          value={password} 
          onChange={(e)=>setPassword(e.target.value)} 
          placeholder="Create a password"
          disabled={loading}
        />
        <PasswordInput 
          label="Confirm Password" 
          id="confirm" 
          value={confirm} 
          onChange={(e)=>setConfirm(e.target.value)} 
          placeholder="Confirm your password"
          disabled={loading}
        />

        <div className="password-requirements">
          <div className={`requirement ${validations.length ? 'ok' : ''}`}>✓ At least 8 characters long</div>
          <div className={`requirement ${validations.upperLower ? 'ok' : ''}`}>✓ Contains uppercase and lowercase letters</div>
          <div className={`requirement ${validations.numberSpecial ? 'ok' : ''}`}>✓ Contains numbers and special characters</div>
        </div>

        <GradientButton type="submit" disabled={!canSubmit}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </GradientButton>

        <div className="divider"><hr /><span style={{color:'#9CA3AF'}}>or</span><hr /></div>

        <SocialLoginButton onClick={()=>console.log('Google sign up')} disabled={loading}>Continue with Google</SocialLoginButton>

        <div className="footer-text">Already have an account? <a className="link" href="/signin">Sign In</a></div>
      </form>
    </AuthLayout>
  );
}
