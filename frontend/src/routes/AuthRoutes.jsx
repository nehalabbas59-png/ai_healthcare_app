import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SignInPage from '../pages/SignInPage';
import SignUpPage from '../pages/SignUpPage';
import OtpVerificationPage from '../pages/OtpVerificationPage';

export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/verify" element={<OtpVerificationPage />} />
    </Routes>
  );
}
