import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMobileScreenButton, faEnvelope, faLock, faUser, faChartLine, faBell, faTags, faSearch } from '@fortawesome/free-solid-svg-icons';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'apple' | null>(null);
  const { signup, loginWithGoogle, loginWithApple, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const success = await signup(email, password, name);
      if (success) {
        navigate('/');
      } else {
        setError('Registration failed. Please check your information.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setOauthLoading('google');
    try {
      const success = await loginWithGoogle();
      if (success) {
        navigate('/');
      } else {
        setError('Google sign-up failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred with Google sign-up.');
    } finally {
      setOauthLoading(null);
    }
  };

  const handleAppleSignup = async () => {
    setError('');
    setOauthLoading('apple');
    try {
      const success = await loginWithApple();
      if (success) {
        navigate('/');
      } else {
        setError('Apple sign-up failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred with Apple sign-up.');
    } finally {
      setOauthLoading(null);
    }
  };

  return (
    <div 
      className="app-shell flex flex-col"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Advertising */}
          <div className="hidden md:block space-y-6">
            <div className="text-left">
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                Join Thousands of
                <span className="block text-primary-600 dark:text-primary-400">Smart Shoppers</span>
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Create your free account and start tracking phone prices today. Get alerts, compare specs, and save money.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <FontAwesomeIcon icon={faChartLine} className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <h3 className="font-semibold text-text-primary text-sm mb-1">Live Updates</h3>
                <p className="text-xs text-text-tertiary">Real-time price tracking</p>
              </div>
              
              <div 
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <FontAwesomeIcon icon={faBell} className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <h3 className="font-semibold text-text-primary text-sm mb-1">Price Alerts</h3>
                <p className="text-xs text-text-tertiary">Get notified of drops</p>
              </div>
              
              <div 
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <FontAwesomeIcon icon={faTags} className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <h3 className="font-semibold text-text-primary text-sm mb-1">Best Deals</h3>
                <p className="text-xs text-text-tertiary">Find lowest prices</p>
              </div>
              
              <div 
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <FontAwesomeIcon icon={faSearch} className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <h3 className="font-semibold text-text-primary text-sm mb-1">Compare</h3>
                <p className="text-xs text-text-tertiary">Side-by-side specs</p>
              </div>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white mb-4">
                <FontAwesomeIcon icon={faMobileScreenButton} className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Create Account
              </h1>
              <p className="text-text-secondary">
                Join us to track phone prices and get the best deals
              </p>
            </div>

            <div 
              className="card p-8 shadow-lg"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border-color)'
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-md bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FontAwesomeIcon icon={faUser} className="text-text-tertiary w-5 h-5" />
                  </div>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2 rounded-md bg-secondary border border-color text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FontAwesomeIcon icon={faEnvelope} className="text-text-tertiary w-5 h-5" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2 rounded-md bg-secondary border border-color text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FontAwesomeIcon icon={faLock} className="text-text-tertiary w-5 h-5" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full pl-10 pr-4 py-2 rounded-md bg-secondary border border-color text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                    placeholder="••••••••"
                  />
                </div>
                <p className="mt-1 text-xs text-text-tertiary">Must be at least 6 characters</p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-primary mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FontAwesomeIcon icon={faLock} className="text-text-tertiary w-5 h-5" />
                  </div>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full pl-10 pr-4 py-2 rounded-md bg-secondary border border-color text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || oauthLoading !== null}
                className="w-full py-3 px-4 bg-primary-600 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{ borderColor: 'var(--border-color)' }}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card-bg text-text-tertiary" style={{ backgroundColor: 'var(--card-bg)' }}>
                  Or continue with
                </span>
              </div>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={loading || oauthLoading !== null}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)'
                }}
              >
                {oauthLoading === 'google' ? (
                  <span className="text-sm">Connecting...</span>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faGoogle} className="w-5 h-5" />
                    <span>Continue with Google</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleAppleSignup}
                disabled={loading || oauthLoading !== null}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)'
                }}
              >
                {oauthLoading === 'apple' ? (
                  <span className="text-sm">Connecting...</span>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faApple} className="w-5 h-5" />
                    <span>Continue with Apple</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 text-center">
                <p className="text-sm text-text-secondary">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-primary-600 dark:text-primary-400 font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer 
        className="w-full py-4 border-t text-center"
        style={{
          borderColor: 'var(--border-color)'
        }}
      >
        <p className="text-sm text-text-tertiary">
          (c) {new Date().getFullYear()} Phone Price Tracker. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

