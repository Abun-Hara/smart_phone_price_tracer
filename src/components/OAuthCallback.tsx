import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

export function OAuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        // Get URL parameters
        const urlParams = new URLSearchParams(location.search);
        const code = urlParams.get('code');
        const state = urlParams.get('state');
        const error = urlParams.get('error');
        
        // Check for OAuth errors
        if (error) {
          setError(`OAuth Error: ${error}`);
          setLoading(false);
          return;
        }

        // Verify state parameter
        const storedState = localStorage.getItem('oauth_state');
        if (!state || state !== storedState) {
          setError('Invalid OAuth state parameter');
          setLoading(false);
          return;
        }

        // Clean up state
        localStorage.removeItem('oauth_state');

        if (code) {
          // Exchange code for tokens (this would be done server-side in a real app)
          // For demo purposes, we'll simulate successful authentication
          await handleSuccessfulOAuth(code);
        } else {
          setError('No authorization code received');
          setLoading(false);
        }
      } catch (err) {
        setError('Authentication failed');
        setLoading(false);
      }
    };

    handleOAuthCallback();
  }, [location, navigate]);

  const handleSuccessfulOAuth = async (code: string) => {
    try {
      // In a real application, you would send the authorization code to your backend
      // which would exchange it for access tokens and user information
      // For this demo, we'll simulate the process
      
      // Simulate API call to exchange code for user info
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create mock user data (in real app, this would come from the OAuth provider)
      const mockUser = {
        email: `user_${Date.now()}@gmail.com`,
        name: 'OAuth User'
      };

      // Set user in context
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      // Redirect to main app
      navigate('/');
    } catch (err) {
      setError('Failed to complete authentication');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary text-text-primary">
        <div className="text-center">
          <FontAwesomeIcon icon={faSpinner} className="w-8 h-8 animate-spin text-primary-600 dark:text-primary-400 mb-4" />
          <p className="text-lg">Completing authentication...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary text-text-primary">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded mb-4">
            <p className="font-bold">Authentication Error</p>
            <p>{error}</p>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return null;
}