import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import MapView from '../components/MapView';
import Footer from '../components/Footer';
import { quickStats, analysisSummary, changeSummary, AMBON_CENTER } from '../data';

export default function Dashboard() {
  const [boundaryData, setBoundaryData] = useState(null);

  useEffect(() => {
    fetch('/data/ambon_boundary.geojson')
      .then(res => res.json())
      .then(data => setBoundaryData(data))
      .catch(() => {});
  }, []);

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Hero Section */}
      <div className="gradient-bg-hero rounded-2xl p-6 md:p-10 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-1 bg-white/15 backdrop-blur-sm rounded-full text-[0.65rem] font-semibold uppercase tracking-wider">
              🛰️ Capstone Project
            </span>
            <span className="px-2.5 py-1 bg-white/15 backdrop-blur-sm rounded-full text-[0.65rem] font-semibold uppercase tracking-wider">
              2024–2025
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black leading-tight mb-3">
            GeoAI WebGIS
          </h1>
          <h2 className="text-base md:text-lg font-medium text-white/80 mb-4 leading-relaxed">
            Vegetation & Non-Vegetation Change Analysis in Ambon City
          </h2>
          <p className="text-sm text-white/60 leading-relaxed max-w-2xl mb-6">
            Powered by Sentinel-2 satellite imagery and Random Forest machine learning model.
            Visualize, explore, and analyze land cover changes across Ambon City.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/map"
              className="px-5 py-2.5 bg-white text-primary-800 rounded-xl text-sm font-bold hover:bg-white/90 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              🗺️ Explore Map
            </Link>
            <Link
              to="/statistics"
              className="px-5 py-2.5 bg-white/15 backdrop-blur-sm text-white border border-white/20 rounded-xl text-sm font-bold hover:bg-white/25 transition-all duration-200"
            >
              📊 View Statistics
            </Link>
            <Link
              to="/change-detection"
              className="px-5 py-2.5 bg-white/15 backdrop-blur-sm text-white border border-white/20 rounded-xl text-sm font-bold hover:bg-white/25 transition-all duration-200"
            >
              🔄 Change Detection
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {quickStats.map((stat, i) => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            subtitle={stat.subtitle}
            color={stat.color}
            delay={i * 100}
          />
        ))}
      </div>

      {/* Map + Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Mini Map */}
        <div className="lg:col-span-2">
          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-surface-900 dark:text-white">Study Area Overview</h3>
                  <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">Ambon City, Maluku Province, Indonesia</p>
                </div>
                <Link
                  to="/map"
                  className="px-3 py-1.5 text-xs font-semibold text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                >
                  Full Map →
                </Link>
              </div>
            </div>
            <MapView
              height="380px"
              showLayers={false}
              showPopupOnClick={true}
              boundaryData={boundaryData}
              zoom={11}
            />
          </div>
        </div>

        {/* Recent Analysis Summary */}
        <div className="space-y-4">
          <div className="glass-card p-5">
            <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-4">Recent Analysis</h3>
            <div className="space-y-3">
              {analysisSummary.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border-l-4 opacity-0 animate-fade-in-up ${
                    item.type === 'positive'
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500'
                      : item.type === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-500'
                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                  }`}
                  style={{ animationDelay: `${(i + 6) * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold text-surface-800 dark:text-surface-200">{item.title}</p>
                    <span className="text-[0.6rem] text-surface-400 font-medium">{item.date}</span>
                  </div>
                  <p className="text-[0.7rem] text-surface-600 dark:text-surface-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Change Summary Card */}
          <div className="glass-card p-5 opacity-0 animate-fade-in-up" style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}>
            <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-3">Net Change Overview</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-surface-500 dark:text-surface-400">Vegetation 2024</span>
                <span className="text-xs font-bold text-surface-800 dark:text-surface-200">
                  {changeSummary.vegPercent2024}%
                </span>
              </div>
              <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-emerald-400 transition-all duration-1000"
                  style={{ width: `${changeSummary.vegPercent2024}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-surface-500 dark:text-surface-400">Vegetation 2025</span>
                <span className="text-xs font-bold text-surface-800 dark:text-surface-200">
                  {changeSummary.vegPercent2025}%
                </span>
              </div>
              <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-primary-500 transition-all duration-1000"
                  style={{ width: `${changeSummary.vegPercent2025}%` }}
                />
              </div>
              <div className="pt-2 border-t border-surface-200 dark:border-surface-700">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">📈</span>
                  <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                    +{changeSummary.netChange_ha.toFixed(0)} ha
                  </span>
                  <span className="text-xs text-surface-500">net gain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {[
          { to: '/map', icon: '🗺️', title: 'Interactive Map', desc: 'Explore GIS layers', color: 'from-emerald-500 to-green-600' },
          { to: '/change-detection', icon: '🔄', title: 'Change Detection', desc: 'Compare 2024 vs 2025', color: 'from-blue-500 to-indigo-600' },
          { to: '/statistics', icon: '📊', title: 'Statistics', desc: 'Charts & metrics', color: 'from-violet-500 to-purple-600' },
          { to: '/about', icon: 'ℹ️', title: 'About Project', desc: 'Methodology & team', color: 'from-amber-500 to-orange-600' },
        ].map((item, i) => (
          <Link
            key={item.to}
            to={item.to}
            className="glass-card p-4 md:p-5 group opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${(i + 10) * 100}ms`, animationFillMode: 'forwards' }}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200 shadow-lg`}>
              <span className="text-lg">{item.icon}</span>
            </div>
            <h4 className="text-sm font-bold text-surface-900 dark:text-white mb-0.5">{item.title}</h4>
            <p className="text-xs text-surface-500 dark:text-surface-400">{item.desc}</p>
          </Link>
        ))}
      </div>

      <Footer />
    </div>
  );
}
