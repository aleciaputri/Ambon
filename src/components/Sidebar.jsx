import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { navItems } from '../data';

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`sidebar glass flex flex-col ${isOpen ? 'open' : ''}`}
        style={{ borderRight: '1px solid var(--glass-border)' }}
      >
        {/* Logo */}
        <div className="p-5 border-b border-white/10 dark:border-surface-700/50">
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="w-10 h-10 rounded-xl gradient-bg-primary flex items-center justify-center shadow-lg">
              <span className="text-white text-lg">🌍</span>
            </div>
            <div>
              <h1 className="text-base font-bold gradient-text leading-tight">GeoAI</h1>
              <p className="text-[0.65rem] text-surface-500 dark:text-surface-400 font-medium">WebGIS Ambon</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-surface-400 dark:text-surface-500 px-3 mb-3">
            Navigation
          </p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${isActive
                    ? 'bg-primary-500/10 text-primary-700 dark:text-primary-400 shadow-sm'
                    : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800/50 hover:text-surface-900 dark:hover:text-surface-200'
                  }`}
              >
                <span className={`text-lg transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse-soft" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10 dark:border-surface-700/50 space-y-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800/50 transition-all duration-200"
          >
            <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            <div
              className={`ml-auto w-10 h-5 rounded-full relative transition-colors duration-300 ${
                isDark ? 'bg-primary-500' : 'bg-surface-300'
              }`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${
                  isDark ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </div>
          </button>

          {/* Version */}
          <div className="px-3 py-2 text-center">
            <p className="text-[0.6rem] text-surface-400 dark:text-surface-500">
              GeoAI WebGIS v1.0 • 2024–2025
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
