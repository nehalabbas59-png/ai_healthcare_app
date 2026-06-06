import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import AuthInput from '../components/AuthInput';
import PasswordInput from '../components/PasswordInput';
import SocialLoginButton from '../components/SocialLoginButton';
import GradientButton from '../components/GradientButton';
import '../styles/auth.css';
import { useAuth } from '../context/AuthContext';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const canSubmit = emailRegex.test(email) && password.length > 0 && !loading;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    
    setLoading(true);
    setError('');
    
    try {
      await signIn({ email, password });
      navigate('/');
    } catch (err) {
      if (err.status === 403) {
        setError('Please verify your email first.');
        navigate('/verify', { state: { email } });
      } else {
        setError(err.message || 'Sign in failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="auth-title">Welcome back</h1>
      <p className="auth-sub">Sign in to continue your health journey</p>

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
          placeholder="Enter your password"
          disabled={loading}
        />

        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <label style={{display:'flex',alignItems:'center',gap:8}}><input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} disabled={loading} /> Remember me</label>
          <a className="link" href="#">Forgot Password?</a>
        </div>

        <GradientButton type="submit" disabled={!canSubmit}>
          {loading ? 'Signing in...' : 'Sign In'}
        </GradientButton>

        <div className="divider"><hr /><span style={{color:'#9CA3AF'}}>or</span><hr /></div>

        <SocialLoginButton onClick={()=>console.log('Google sign in')} disabled={loading}>Continue with Google</SocialLoginButton>

        <div className="footer-text">Don't have an account? <a className="link" href="/signup">Sign Up</a></div>
      </form>
    </AuthLayout>
  );
}
