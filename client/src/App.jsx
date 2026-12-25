import AppShell from "./components/AppShell";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const TripDetails = lazy(() => import("./pages/TripDetails"));
const CreateTrip = lazy(() => import("./pages/CreateTrip"));
const OTPVerification = lazy(() => import("./pages/OTPVerification"));
const HomePage = lazy(() => import("./pages/HomePage"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const AIPlannerPage = lazy(() => import("./pages/AIPlannerPage"));

const ProtectedRoute = ({ children }) => {
  const { token } = useAuthStore();
  return token ? <AppShell>{children}</AppShell> : <Navigate to="/login" replace />;
};

const GuestRoute = ({ children }) => {
  const { token } = useAuthStore();
  return token ? <Navigate to="/dashboard" replace /> : children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status" className="p-8 text-center text-gray-500">Loading…</p>}>
      <Routes>
        {/* Home page — redirects to dashboard if already logged in */}
        <Route path="/" element={<GuestRoute><HomePage /></GuestRoute>} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/verify-otp" element={<GuestRoute><OTPVerification /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/trip/new" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>} />
        <Route path="/trip/:id" element={<ProtectedRoute><TripDetails /></ProtectedRoute>} />
        <Route path="/trips/:id" element={<ProtectedRoute><TripDetails /></ProtectedRoute>} />
        <Route path="/ai-planner" element={<ProtectedRoute><AIPlannerPage /></ProtectedRoute>} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
