import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  loginWithApple: () => Promise<boolean>;
  logout: () => void;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call - in real app, this would be an actual API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple validation
    if (email && password.length >= 6) {
      const userData: User = {
        email,
        name: email.split('@')[0] // Extract name from email
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple validation
    if (email && password.length >= 6 && name) {
      const userData: User = {
        email,
        name
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    // Redirect to Google OAuth
    const clientId = 'YOUR_GOOGLE_CLIENT_ID'; // Replace with actual Google OAuth client ID
    const redirectUri = `${window.location.origin}/auth/google/callback`;
    const scope = 'openid email profile';
    const state = Math.random().toString(36).substring(2);
    
    // Store state for verification
    localStorage.setItem('oauth_state', state);
    
    // Build Google OAuth URL
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${encodeURIComponent(clientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent(scope)}` +
      `&state=${encodeURIComponent(state)}` +
      `&access_type=offline`;
    
    // Redirect to Google OAuth
    window.location.href = googleAuthUrl;
    return true;
  };

  const loginWithApple = async (): Promise<boolean> => {
    // Redirect to Apple Sign In
    const clientId = 'YOUR_APPLE_CLIENT_ID'; // Replace with actual Apple OAuth client ID
    const redirectUri = `${window.location.origin}/auth/apple/callback`;
    const scope = 'name email';
    const state = Math.random().toString(36).substring(2);
    
    // Store state for verification
    localStorage.setItem('oauth_state', state);
    
    // Build Apple OAuth URL
    const appleAuthUrl = `https://appleid.apple.com/auth/authorize?` +
      `client_id=${encodeURIComponent(clientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=code%20id_token` +
      `&scope=${encodeURIComponent(scope)}` +
      `&response_mode=form_post` +
      `&state=${encodeURIComponent(state)}`;
    
    // Redirect to Apple OAuth
    window.location.href = appleAuthUrl;
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authProvider');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        loginWithGoogle,
        loginWithApple,
        logout,
        setUser,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
