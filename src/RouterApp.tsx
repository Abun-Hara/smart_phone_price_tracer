import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import App from './App';
import { ProtectedRoute } from './components/ProtectedRoute';
import { OAuthCallback } from './components/OAuthCallback';
import { Contact } from './components/Contact';

function AuthApp() {
  const { isAuthenticated } = useAuth();
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes - accessible without authentication */}
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/" replace /> : <Login />
        } />
        <Route path="/signup" element={
          isAuthenticated ? <Navigate to="/" replace /> : <Signup />
        } />
        
        {/* OAuth callback routes */}
        <Route path="/auth/google/callback" element={<OAuthCallback />} />
        <Route path="/auth/apple/callback" element={<OAuthCallback />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/phones/*" element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        } />
        <Route path="*" element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default AuthApp;
