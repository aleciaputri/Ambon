import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const pageTitles = {
  '/': 'Dashboard',
  '/map': 'Interactive Map',
  '/change-detection': 'Change Detection',
  '/statistics': 'Statistics',
  '/about': 'About',
};

export default function Navbar({ onToggleSidebar, onSearch }) {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [searchValue, setSearchValue] = useState('');
  const title = pageTitles[location.pathname] || 'GeoAI WebGIS';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim() && onSearch) {
      onSearch(searchValue.trim());
    }
  };

  return (
    <header className="glass sticky top-0 z-20 px-4 md:px-6" style={{ height: 'var(--navbar-height)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="h-full flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800/50 transition-colors lg:hidden"
            aria-label="Toggle sidebar"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div>
            <h2 className="text-base font-bold text-surface-900 dark:text-white">{title}</h2>
            <p className="text-[0.65rem] text-surface-500 dark:text-surface-400 hidden sm:block">
              GeoAI WebGIS — Vegetation Change Analysis
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Search (desktop only) */}
          <form onSubmit={handleSubmit} className="search-bar hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-100/80 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-surface-400">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search (e.g. Sirimau)..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="bg-transparent border-none outline-none text-xs w-36 text-surface-700 dark:text-surface-300 placeholder-surface-400"
            />
          </form>

          {/* Dark mode (desktop) */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800/50 transition-all duration-200"
            aria-label="Toggle theme"
          >
            <span className="text-base">{isDark ? '☀️' : '🌙'}</span>
          </button>

          {/* User avatar placeholder */}
          <div className="w-8 h-8 rounded-full gradient-bg-primary flex items-center justify-center text-white text-xs font-bold shadow-md">
            G
          </div>
        </div>
      </div>
    </header>
  );
}
