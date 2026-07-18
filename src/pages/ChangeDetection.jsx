import { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import StatCard from '../components/StatCard';
import Legend from '../components/Legend';
import Footer from '../components/Footer';
import { changeMapData, changeSummary } from '../data';

const changeLegendItems = [
  { label: 'Stable Vegetation', color: '#22c55e' },
  { label: 'Stable Non-Vegetation', color: '#94a3b8' },
  { label: 'Vegetation Gain', color: '#3b82f6' },
  { label: 'Vegetation Loss', color: '#ef4444' },
  { label: 'Changed Area', color: '#eab308' },
];

export default function ChangeDetection() {
  const [sliderValue, setSliderValue] = useState(50);
  const [boundaryData, setBoundaryData] = useState(null);
  const [gainData, setGainData] = useState(null);
  const [lossData, setLossData] = useState(null);

  useEffect(() => {
    fetch('/data/ambon_boundary.geojson')
      .then(res => res.json())
      .then(data => setBoundaryData(data))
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

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="glass-card p-5 md:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-surface-900 dark:text-white mb-1">
              🔄 Change Detection Analysis
            </h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">
              Land cover changes between 2024 and 2025 using post-classification comparison
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1.5 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-lg text-xs font-bold">
              Random Forest
            </span>
            <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-bold">
              Sentinel-2
            </span>
          </div>
        </div>
      </div>

      {/* Change Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          icon="📉"
          label="Vegetation Loss"
          value={`${changeMapData.lossVegetasi.area_ha.toFixed(0)} ha`}
          subtitle={`${changeMapData.lossVegetasi.percentage.toFixed(2)}% of city`}
          color="bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"
          delay={0}
        />
        <StatCard
          icon="📈"
          label="Vegetation Gain"
          value={`${changeMapData.gainVegetasi.area_ha.toFixed(0)} ha`}
          subtitle={`${changeMapData.gainVegetasi.percentage.toFixed(2)}% of city`}
          color="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
          delay={100}
        />
        <StatCard
          icon="🔄"
          label="Total Changed Area"
          value={`${(changeMapData.gainVegetasi.area_ha + changeMapData.lossVegetasi.area_ha).toFixed(0)} ha`}
          subtitle={`Net: +${changeSummary.netChange_ha.toFixed(0)} ha`}
          color="bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
          delay={200}
        />
      </div>

      {/* Map Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/30">
              <h3 className="text-sm font-bold text-surface-900 dark:text-white">Map Comparison Slider</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">
                Drag the slider to compare vegetation maps between years
              </p>
            </div>
            <div className="comparison-container relative">
              {/* 2024 Map Side */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <MapView
                  height="500px"
                  showLayers={false}
                  showPopupOnClick={false}
                  boundaryData={boundaryData}
                  className="rounded-none"
                  zoom={11}
                />
                <div className="absolute top-3 left-3 z-[500]">
                  <span className="glass px-3 py-1.5 rounded-lg text-xs font-bold text-primary-700 dark:text-primary-400">
                    2024
                  </span>
                </div>
              </div>

              {/* 2025 Map Side */}
              <div className="absolute inset-0">
                <MapView
                  height="500px"
                  showLayers={false}
                  showPopupOnClick={false}
                  boundaryData={boundaryData}
                  gainData={gainData}
                  lossData={lossData}
                  className="rounded-none"
                  zoom={11}
                />
                <div className="absolute top-3 right-3 z-[500]">
                  <span className="glass px-3 py-1.5 rounded-lg text-xs font-bold text-blue-700 dark:text-blue-400">
                    2025
                  </span>
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(parseInt(e.target.value))}
                className="comparison-slider"
              />

              {/* Slider line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-[11] pointer-events-none"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <span className="text-surface-600 text-xs font-bold">⬌</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Change Statistics Sidebar */}
        <div className="space-y-4">
          <Legend items={changeLegendItems} title="Legend" />

          <div className="glass-card p-5">
            <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-4">Change Statistics</h3>
            <div className="space-y-3">
              {[
                { label: 'Stable Vegetation', value: changeMapData.tetapVegetasi.area_ha, pct: changeMapData.tetapVegetasi.percentage, color: '#22c55e' },
                { label: 'Stable Non-Veg', value: changeMapData.tetapNonVegetasi.area_ha, pct: changeMapData.tetapNonVegetasi.percentage, color: '#94a3b8' },
                { label: 'Vegetation Gain', value: changeMapData.gainVegetasi.area_ha, pct: changeMapData.gainVegetasi.percentage, color: '#3b82f6' },
                { label: 'Vegetation Loss', value: changeMapData.lossVegetasi.area_ha, pct: changeMapData.lossVegetasi.percentage, color: '#ef4444' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-surface-600 dark:text-surface-400 font-medium">{item.label}</span>
                    <span className="text-xs font-bold text-surface-800 dark:text-surface-200">
                      {item.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <p className="text-[0.6rem] text-surface-400 mt-0.5">{item.value.toFixed(0)} ha</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="text-sm font-bold text-surface-900 dark:text-white mb-3">Summary</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-surface-500 dark:text-surface-400">City Total Area</span>
                <span className="font-bold text-surface-800 dark:text-surface-200">{changeSummary.cityArea_ha.toFixed(0)} ha</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500 dark:text-surface-400">Change Rate</span>
                <span className="font-bold text-primary-600 dark:text-primary-400">+{changeSummary.changePercentage.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500 dark:text-surface-400">Net Change</span>
                <span className="font-bold text-primary-600 dark:text-primary-400">+{changeSummary.netChange_ha.toFixed(0)} ha</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
