import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import Chat from '../pages/Chat';
import SignInPage from '../pages/SignInPage';
import SignUpPage from '../pages/SignUpPage';
import OtpVerificationPage from '../pages/OtpVerificationPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <Dashboard />
          </MainLayout>
        }
      />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/verify" element={<OtpVerificationPage />} />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  );
}
