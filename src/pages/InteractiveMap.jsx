import { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import Legend from '../components/Legend';

const mapLegendItems = [
  { label: 'Ambon Boundary', color: '#166534' },
  { label: 'Vegetation 2024', color: '#22c55e' },
  { label: 'Vegetation 2025', color: '#16a34a' },
  { label: 'Vegetation Gain', color: '#3b82f6' },
  { label: 'Vegetation Loss', color: '#ef4444' },
];

export default function InteractiveMap({ viewport, clearViewport }) {
  const [boundaryData, setBoundaryData] = useState(null);
  const [vegData2024, setVegData2024] = useState(null);
  const [vegData2025, setVegData2025] = useState(null);
  const [gainData, setGainData] = useState(null);
  const [lossData, setLossData] = useState(null);
  const [showLegend, setShowLegend] = useState(true);

  useEffect(() => {
    fetch('/data/ambon_boundary.geojson')
      .then(res => res.json())
      .then(data => setBoundaryData(data))
      .catch(() => {});

    fetch('/data/veg_2024.geojson')
      .then(res => res.json())
      .then(data => setVegData2024(data))
      .catch(() => {});

    fetch('/data/veg_2025.geojson')
      .then(res => res.json())
      .then(data => setVegData2025(data))
      .catch(() => {});

    fetch('/data/gain.geojson')
      .then(res => res.json())
      .then(data => setGainData(data))
      .catch(() => {});

    fetch('/data/loss.geojson')
      .then(res => res.json())
      .then(data => setLossData(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (viewport) {
      const timer = setTimeout(() => {
        clearViewport();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [viewport, clearViewport]);

  return (
    <div className="h-[calc(100vh-var(--navbar-height))] relative">
      {/* Toolbar */}
      <div className="absolute top-3 left-3 z-[1000] flex items-center gap-2">
        <button
          onClick={() => setShowLegend(!showLegend)}
          className="glass px-3 py-2 rounded-xl text-xs font-semibold text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
        >
          {showLegend ? '🔽 Hide Legend' : '🔼 Show Legend'}
        </button>
        <button
          className="glass px-3 py-2 rounded-xl text-xs font-semibold text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
          onClick={() => alert('Download Map feature will be available when connected to backend.')}
        >
          📥 Download Map
        </button>
        <button
          className="glass px-3 py-2 rounded-xl text-xs font-semibold text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
          onClick={() => alert('Export Report feature will be available when connected to backend.')}
        >
          📄 Export Report
        </button>
      </div>

      {/* Map */}
      <MapView
        height="100%"
        showLayers={true}
        showPopupOnClick={true}
        boundaryData={boundaryData}
        vegData2024={vegData2024}
        vegData2025={vegData2025}
        gainData={gainData}
        lossData={lossData}
        className="rounded-none"
        center={viewport?.center}
        zoom={viewport?.zoom}
      />

      {/* Floating Legend */}
      {showLegend && (
        <div className="absolute bottom-6 right-6 z-[1000] animate-fade-in">
          <Legend items={mapLegendItems} title="Map Legend" />
        </div>
      )}

      {/* Coordinates Display */}
      <div className="absolute bottom-6 left-6 z-[1000]">
        <div className="glass px-3 py-2 rounded-xl">
          <p className="text-[0.65rem] text-surface-500 dark:text-surface-400 font-medium">
            📍 Center: -3.6954°S, 128.1814°E • Ambon City, Maluku
          </p>
        </div>
      </div>
    </div>
  );
}
