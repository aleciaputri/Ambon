import { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import MapView from '../components/MapView';
import { methodologySteps, spectralBands, projectTeam, references, modelEvaluation } from '../data';

export default function About() {
  const [boundaryData, setBoundaryData] = useState(null);

  useEffect(() => {
    fetch('/data/ambon_boundary.geojson')
      .then(res => res.json())
      .then(data => setBoundaryData(data))
      .catch(() => {});
  }, []);

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="gradient-bg-hero rounded-2xl p-6 md:p-10 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/4 blur-3xl" />
        </div>
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-white/15 backdrop-blur-sm rounded-full text-[0.65rem] font-semibold uppercase tracking-wider mb-3">
            ℹ️ About This Project
          </span>
          <h1 className="text-2xl md:text-3xl font-black mb-3">
            GeoAI WebGIS for Vegetation &<br />Non-Vegetation Change Analysis
          </h1>
          <p className="text-sm text-white/70 max-w-2xl leading-relaxed">
            A capstone research project utilizing artificial intelligence and remote sensing
            to monitor and analyze vegetation dynamics in Ambon City, Maluku Province, Indonesia.
          </p>
        </div>
      </div>

      {/* Project Background */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6">
          <h2 className="text-base font-bold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-sm">📋</span>
            Project Background
          </h2>
          <div className="space-y-3 text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
            <p>
              Ambon City, the capital of Maluku Province, has been experiencing significant
              land cover changes due to urban expansion, infrastructure development, and
              natural phenomena. Monitoring vegetation changes is crucial for sustainable
              urban planning and environmental conservation.
            </p>
            <p>
              This project leverages <strong className="text-surface-800 dark:text-surface-200">Google Earth Engine (GEE)</strong> cloud
              computing platform and <strong className="text-surface-800 dark:text-surface-200">Sentinel-2</strong> multispectral satellite
              imagery to perform binary classification of vegetation and non-vegetation areas
              using a <strong className="text-surface-800 dark:text-surface-200">Random Forest</strong> machine learning model.
            </p>
            <p>
              The classification results for 2024 and 2025 are then compared using
              post-classification change detection to identify areas of vegetation gain,
              vegetation loss, and stable land cover.
            </p>
          </div>
        </div>

        {/* Study Area */}
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/30">
            <h2 className="text-base font-bold text-surface-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-sm">🗺️</span>
              Study Area
            </h2>
            <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
              Ambon City, Maluku Province • 5 Sub-districts • ~304 km²
            </p>
          </div>
          <MapView
            height="280px"
            showLayers={false}
            showPopupOnClick={false}
            boundaryData={boundaryData}
            zoom={11}
          />
        </div>
      </div>

      {/* Technology Stack */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sentinel-2 */}
        <div className="glass-card p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-3 shadow-lg">
            <span className="text-white text-lg">🛰️</span>
          </div>
          <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-2">Sentinel-2</h3>
          <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed mb-3">
            ESA's Copernicus Sentinel-2 mission provides high-resolution multispectral imagery
            at 10-20m spatial resolution with a 5-day revisit time.
          </p>
          <div className="space-y-1.5">
            <p className="text-[0.65rem] font-bold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Bands Used</p>
            <div className="flex flex-wrap gap-1.5">
              {spectralBands.map((band) => (
                <span
                  key={band.name}
                  className="px-2 py-0.5 rounded-md text-[0.6rem] font-bold text-white"
                  style={{ backgroundColor: band.color }}
                >
                  {band.name} ({band.description})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* GEE */}
        <div className="glass-card p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-3 shadow-lg">
            <span className="text-white text-lg">☁️</span>
          </div>
          <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-2">Google Earth Engine</h3>
          <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed mb-3">
            A cloud-based platform for planetary-scale geospatial analysis. GEE provides
            access to multi-petabyte satellite imagery archives and powerful computing
            infrastructure for large-scale processing.
          </p>
          <div className="space-y-1 text-xs text-surface-500 dark:text-surface-400">
            <p>• Cloud computing platform</p>
            <p>• Sentinel-2 archive access</p>
            <p>• JavaScript/Python API</p>
          </div>
        </div>

        {/* Random Forest */}
        <div className="glass-card p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mb-3 shadow-lg">
            <span className="text-white text-lg">🤖</span>
          </div>
          <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-2">Random Forest</h3>
          <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed mb-3">
            An ensemble machine learning algorithm that constructs multiple decision trees
            and outputs the mode of the classes for classification tasks.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-lg font-black text-primary-600 dark:text-primary-400">{modelEvaluation.number_of_trees}</p>
              <p className="text-[0.6rem] text-surface-500">Trees</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-lg font-black text-primary-600 dark:text-primary-400">{(modelEvaluation.overall_accuracy * 100).toFixed(1)}%</p>
              <p className="text-[0.6rem] text-surface-500">Accuracy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Methodology */}
      <div className="glass-card p-5 md:p-6">
        <h2 className="text-base font-bold text-surface-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center text-sm">🔬</span>
          Methodology
        </h2>
        <div className="space-y-6 max-w-3xl">
          {methodologySteps.map((step, i) => (
            <div
              key={i}
              className="methodology-step opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${i * 150}ms`, animationFillMode: 'forwards' }}
            >
              <div className="step-dot" />
              <div className="glass-card p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400 rounded-md text-[0.6rem] font-bold">
                    Step {step.step}
                  </span>
                  <h4 className="text-sm font-bold text-surface-900 dark:text-white">{step.title}</h4>
                </div>
                <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Team */}
      <div className="glass-card p-5 md:p-6">
        <h2 className="text-base font-bold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-sm">👥</span>
          Project Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projectTeam.map((member, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-surface-50/80 dark:bg-surface-800/30 border border-surface-200/50 dark:border-surface-700/30 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-full gradient-bg-primary flex items-center justify-center mx-auto mb-3 shadow-lg">
                <span className="text-white text-xl font-bold">{member.name.charAt(0)}</span>
              </div>
              <h4 className="text-sm font-bold text-surface-900 dark:text-white">{member.name}</h4>
              <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">{member.role}</p>
              <p className="text-[0.65rem] text-surface-400 mt-0.5">{member.affiliation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* References */}
      <div className="glass-card p-5 md:p-6">
        <h2 className="text-base font-bold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-sm">📚</span>
          References
        </h2>
        <ol className="space-y-2">
          {references.map((ref, i) => (
            <li key={i} className="flex gap-3 text-xs text-surface-600 dark:text-surface-400 leading-relaxed">
              <span className="font-bold text-surface-400 dark:text-surface-500 flex-shrink-0">[{i + 1}]</span>
              <span>{ref}</span>
            </li>
          ))}
        </ol>
      </div>

      <Footer />
    </div>
  );
}
