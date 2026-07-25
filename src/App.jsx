import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PublicLayout from './layouts/PublicLayout.jsx';
import AppLayout from './layouts/AppLayout.jsx';

import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import OtpVerification from './pages/OtpVerification.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MyApplications from './pages/MyApplications.jsx';
import ApplyWizard from './pages/ApplyWizard.jsx';
import Profile from './pages/Profile.jsx';
import Notifications from './pages/Notifications.jsx';
import HelpCenter from './pages/HelpCenter.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: '12px' } }} />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<OtpVerification />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/apply" element={<ApplyWizard />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
