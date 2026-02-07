import { Link } from 'react-router-dom';

export function Contact() {
  return (
    <div 
      className="app-shell flex flex-col"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      <header 
        className="w-full border-b"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-text-primary">Contact</h1>
          <Link to="/phones" className="text-sm text-primary-600 dark:text-primary-400">
            Back to phones
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-text-primary mb-2">Get in touch</h2>
            <p className="text-sm text-text-secondary mb-6">
              Questions, feedback, or support requests. We respond within 1-2 business days.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Full name</label>
                <input
                  type="text"
                  className="w-full rounded-md bg-secondary border border-color px-3 py-2 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Email</label>
                <input
                  type="email"
                  className="w-full rounded-md bg-secondary border border-color px-3 py-2 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-text-primary mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full rounded-md bg-secondary border border-color px-3 py-2 text-sm"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                placeholder="How can we help?"
              />
            </div>

            <button
              type="button"
              className="mt-6 inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Send message
            </button>
          </div>
        </div>
      </main>

      <footer 
        className="w-full py-4 border-t text-center"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <p className="text-sm text-text-tertiary">
          (c) {new Date().getFullYear()} Phone Price Tracker. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Contact;
