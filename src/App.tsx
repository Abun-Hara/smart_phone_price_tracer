import { PhoneProvider, usePhones } from '@/context/PhoneContext';
import { useOsFilter } from '@/hooks/useOsFilter';
import { useWebSocketSimulation } from '@/hooks/useWebSocketSimulation';
import { OsFilter } from '@/components/OsFilter';
import { PhoneList } from '@/components/PhoneList';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignal, faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { ErrorBoundary } from './components/ErrorBoundary';
import ThemeToggle from './components/ThemeToggle';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Profile Dropdown Component
function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-secondary border border-color rounded-full flex items-center justify-center text-text-primary hover:bg-secondary/80 transition-colors"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
        aria-label="Profile"
      >
        <FontAwesomeIcon icon={faUser} className="w-5 h-5" />
      </button>
      
      {isOpen && (
        <div 
          className="absolute bottom-12 left-0 w-64 bg-card-bg border border-color rounded-lg shadow-lg p-4"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="text-sm font-medium text-text-primary mb-2">
            {user?.name ?? 'Guest'}
          </div>
          <div className="text-xs text-text-secondary mb-4">
            {user?.email ?? 'Not signed in'}
          </div>
          <div className="flex items-center justify-between rounded-md border border-color px-3 py-2 mb-3">
            <span className="text-sm text-text-secondary">Theme</span>
            <ThemeToggle />
          </div>
          {user && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
            >
              <FontAwesomeIcon icon={faRightFromBracket} className="w-4 h-4" />
              Logout
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function AppContent() {
  const { phones } = usePhones();
  const { selectedOs, selectOs, filteredPhones } = useOsFilter(phones);
  useWebSocketSimulation();
  const [sort, setSort] = useState<'name-asc' | 'name-desc' | 'price-asc' | 'price-desc'>('name-asc');
  const { user } = useAuth();

  // Function to create personalized greeting
  const getGreeting = () => {
    if (!user || !user.name) return '';

    const lettersOnly = user.name.replace(/[^A-Za-z]/g, '');
    if (!lettersOnly) return '';
    const visible = lettersOnly.slice(0, 5);
    const suffix = lettersOnly.length > 5 ? '...' : '';
    return `Hi ${visible}${suffix}`;
  };

  const sortedPhones = useMemo(() => {
    const copy = [...filteredPhones];
    switch (sort) {
      case 'name-asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case 'price-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return copy.sort((a, b) => b.price - a.price);
      default:
        return copy;
    }
  }, [filteredPhones, sort]);

  return (
    <div 
      className="app-shell bg-primary text-text-primary font-sans"
      style={{
        // Use CSS variables for better theming
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      <header 
        className="sticky top-0 z-10 bg-secondary/80 backdrop-blur-md border-b border-color"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400 tracking-tight">
                Phone Price Tracker
              </h1>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                title="Simulated real-time updates"
              >
                <FontAwesomeIcon icon={faSignal} className="w-3 h-3 animate-pulse" />
                Live
              </span>
            </div>
            <div className="flex items-center gap-4">
              {user && (
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  {getGreeting()}
                </span>
              )}
              <Link
                to="/contact"
                className="text-sm px-3 py-1.5 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <section className="mb-6 sm:mb-8">
          <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Operating system
          </h2>
          <OsFilter selectedOs={selectedOs} onSelect={selectOs} />
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <label className="text-sm text-text-secondary">Sort:</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="theme-select text-sm rounded-md bg-secondary border border-color px-3 py-2"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="name-asc">Name ↑</option>
              <option value="name-desc">Name ↓</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
            </select>
          </div>
        </section>

        <section>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-text-primary">
              {selectedOs === 'all'
                ? `All phones (${filteredPhones.length})`
                : `${selectedOs} (${filteredPhones.length})`}
            </h2>
          </div>
          <PhoneList phones={sortedPhones} />
        </section>
      </main>

      <div className="fixed" style={{ zIndex: 60, bottom: '20px', left: '20px' }}>
        <ProfileDropdown />
      </div>

      <div className="w-full py-4 text-center border-t border-color">
        <p className="text-lg sm:text-xl font-semibold text-text-secondary">
          Follow this page for new arrivals and fresh price drops.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PhoneProvider>
      <ErrorBoundary>
        <AppContent />
        <div className="fixed" style={{ zIndex: 60, bottom: '20px', left: '20px' }}>
          <ProfileDropdown />
        </div>
      </ErrorBoundary>
    </PhoneProvider>
  );
}

