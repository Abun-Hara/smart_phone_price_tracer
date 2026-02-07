import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMobileScreenButton, faEnvelope, faLock, faChartLine, faBell, faTags, faSearch } from '@fortawesome/free-solid-svg-icons';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'apple' | null>(null);
  const { login, loginWithGoogle, loginWithApple, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid email or password. Password must be at least 6 characters.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setOauthLoading('google');
    try {
      const success = await loginWithGoogle();
      if (success) {
        navigate('/');
      } else {
        setError('Google sign-in failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred with Google sign-in.');
    } finally {
      setOauthLoading(null);
    }
  };

  const handleAppleLogin = async () => {
    setError('');
    setOauthLoading('apple');
    try {
      const success = await loginWithApple();
      if (success) {
        navigate('/');
      } else {
        setError('Apple sign-in failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred with Apple sign-in.');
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
                Track Phone Prices
                <span className="block text-primary-600 dark:text-primary-400">In Real-Time</span>
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Stay ahead with live price updates, compare specifications, and never miss a great deal.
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

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white mb-4">
                <FontAwesomeIcon icon={faMobileScreenButton} className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Welcome Back
              </h1>
              <p className="text-text-secondary">
                Sign in to track phone prices in real-time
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
                </div>

                <button
                  type="submit"
                  disabled={loading || oauthLoading !== null}
                  className="w-full py-3 px-4 bg-primary-600 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Signing in...' : 'Sign In'}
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
                  onClick={handleGoogleLogin}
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
                  onClick={handleAppleLogin}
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
                  Don't have an account?{' '}
                  <Link
                    to="/signup"
                    className="text-primary-600 dark:text-primary-400 font-medium"
                  >
                    Sign up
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

