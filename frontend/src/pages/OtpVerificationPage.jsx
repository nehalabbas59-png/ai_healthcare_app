import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import OtpInput from '../components/OtpInput';
import GradientButton from '../components/GradientButton';
import useOtpTimer from '../hooks/useOtpTimer';
import maskEmail from '../utils/maskEmail';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function OtpVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyOTP } = useAuth();
  const email = (location.state && location.state.email) || '';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const timer = useOtpTimer(59);

  const canVerify = otp.length === 6 && !loading;

  async function handleVerify() {
    if (!canVerify) return;
    
    setLoading(true);
    setError('');
    
    try {
      await verifyOTP({ email, otp });
      navigate('/signin');
    } catch (err) {
      setError(err.message || 'OTP verification is not supported by the current backend. Please sign in after registering.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError('OTP verification is not supported by the current backend. Please sign in after registering.');
  }

  if (!email) {
    return (
      <AuthLayout>
        <div style={{textAlign:'center'}}>
          <p>No email found. Please <a href="/signup">sign up again</a>.</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <a className="back-button" onClick={() => navigate(-1)}>← Back</a>
      <div className="otp-header">
        <h1 className="auth-title">Verify your email</h1>
        <p className="auth-sub">We've sent a 6-digit code to</p>
        <div className="auth-email">{maskEmail(email)}</div>
      </div>

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      <OtpInput length={6} value={otp} onChange={setOtp} />

      <div className="resend-line">
        <span>Didn't receive the code?</span>{' '}
        {timer.active ? (
          <strong>Resend in {timer.formatted()}</strong>
        ) : (
          <button className="link" onClick={handleResend} disabled={loading}>Resend</button>
        )}
      </div>

      <GradientButton
        onClick={handleVerify}
        disabled={!canVerify}
        className="verify-button"
      >
        {loading ? 'Verifying...' : 'Verify & Continue'}
        <ArrowRight className="ml-2" />
      </GradientButton>

      <div className="security-box">
        <div className="shield">🔒</div>
        <div>
          <div className="security-title">Secure & Private</div>
          <div className="security-sub">Your information is encrypted and secure</div>
        </div>
      </div>
    </AuthLayout>
  );
}
