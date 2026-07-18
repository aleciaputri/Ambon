import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend as ChartLegend,
  Filler,
} from 'chart.js';
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2';
import ChartCard from '../components/ChartCard';
import StatCard from '../components/StatCard';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import {
  classAreaData,
  changeMapData,
  modelEvaluation,
  confusionMatrix,
  featureImportance,
} from '../data';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  ChartLegend,
  Filler
);

export default function Statistics() {
  const { isDark } = useTheme();

  const textColor = isDark ? '#e2e8f0' : '#334155';
  const gridColor = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(148,163,184,0.2)';
  const bgWhite = isDark ? '#1e293b' : '#ffffff';

  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: textColor, font: { family: 'Inter', size: 11, weight: '500' }, padding: 16 },
      },
      tooltip: {
        backgroundColor: isDark ? '#334155' : '#1e293b',
        titleFont: { family: 'Inter', weight: '700' },
        bodyFont: { family: 'Inter' },
        cornerRadius: 8,
        padding: 12,
      },
    },
  };

  // Bar Chart - Area comparison
  const barData = {
    labels: ['Vegetation', 'Non-Vegetation'],
    datasets: [
      {
        label: '2024 (ha)',
        data: [classAreaData[2024].vegetation.area_ha, classAreaData[2024].nonVegetation.area_ha],
        backgroundColor: 'rgba(34, 197, 94, 0.7)',
        borderColor: '#22c55e',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
      {
        label: '2025 (ha)',
        data: [classAreaData[2025].vegetation.area_ha, classAreaData[2025].nonVegetation.area_ha],
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: '#3b82f6',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const barOptions = {
    ...chartDefaults,
    scales: {
      x: { ticks: { color: textColor, font: { family: 'Inter', weight: '500' } }, grid: { display: false } },
      y: { ticks: { color: textColor, font: { family: 'Inter' } }, grid: { color: gridColor }, beginAtZero: true },
    },
  };

  // Pie Chart - 2025 distribution
  const pieData = {
    labels: ['Vegetation', 'Non-Vegetation'],
    datasets: [{
      data: [classAreaData[2025].vegetation.percentage, classAreaData[2025].nonVegetation.percentage],
      backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(148, 163, 184, 0.8)'],
      borderColor: [bgWhite, bgWhite],
      borderWidth: 3,
      hoverOffset: 8,
    }],
  };

  const pieOptions = {
    ...chartDefaults,
    cutout: '0%',
  };

  // Line Chart - Vegetation trend
  const lineData = {
    labels: ['2024', '2025'],
    datasets: [
      {
        label: 'Vegetation (%)',
        data: [classAreaData[2024].vegetation.percentage, classAreaData[2025].vegetation.percentage],
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: bgWhite,
        pointBorderWidth: 3,
        borderWidth: 3,
      },
      {
        label: 'Non-Vegetation (%)',
        data: [classAreaData[2024].nonVegetation.percentage, classAreaData[2025].nonVegetation.percentage],
        borderColor: '#94a3b8',
        backgroundColor: 'rgba(148, 163, 184, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#94a3b8',
        pointBorderColor: bgWhite,
        pointBorderWidth: 3,
        borderWidth: 3,
      },
    ],
  };

  const lineOptions = {
    ...chartDefaults,
    scales: {
      x: { ticks: { color: textColor, font: { family: 'Inter', weight: '600' } }, grid: { display: false } },
      y: {
        ticks: { color: textColor, font: { family: 'Inter' }, callback: v => v + '%' },
        grid: { color: gridColor },
        min: 0,
        max: 100,
      },
    },
  };

  // Change Doughnut
  const changeData = {
    labels: ['Stable Vegetation', 'Stable Non-Veg', 'Gain', 'Loss'],
    datasets: [{
      data: [
        changeMapData.tetapVegetasi.percentage,
        changeMapData.tetapNonVegetasi.percentage,
        changeMapData.gainVegetasi.percentage,
        changeMapData.lossVegetasi.percentage,
      ],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(148, 163, 184, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(239, 68, 68, 0.8)',
      ],
      borderColor: [bgWhite, bgWhite, bgWhite, bgWhite],
      borderWidth: 3,
      hoverOffset: 8,
    }],
  };

  // Feature importance bar
  const featureData = {
    labels: featureImportance.map(f => f.name),
    datasets: [{
      label: 'Importance',
      data: featureImportance.map(f => f.importance),
      backgroundColor: featureImportance.map(f => f.color + 'cc'),
      borderColor: featureImportance.map(f => f.color),
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  const featureOptions = {
    ...chartDefaults,
    indexAxis: 'y',
    scales: {
      x: { ticks: { color: textColor, font: { family: 'Inter' } }, grid: { color: gridColor }, max: 0.5 },
      y: { ticks: { color: textColor, font: { family: 'Inter', weight: '600' } }, grid: { display: false } },
    },
    plugins: {
      ...chartDefaults.plugins,
      legend: { display: false },
    },
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="glass-card p-5 md:p-6">
        <h1 className="text-xl font-black text-surface-900 dark:text-white mb-1">
          📊 Analytics Dashboard
        </h1>
        <p className="text-sm text-surface-500 dark:text-surface-400">
          Comprehensive statistics from the Random Forest classification model
        </p>
      </div>

      {/* Model Performance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          icon="🎯" label="Accuracy"
          value={`${(modelEvaluation.overall_accuracy * 100).toFixed(2)}%`}
          color="bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300"
          delay={0}
        />
        <StatCard
          icon="📐" label="Precision"
          value={`${(modelEvaluation.precision * 100).toFixed(2)}%`}
          color="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
          delay={100}
        />
        <StatCard
          icon="🔍" label="Recall"
          value={`${(modelEvaluation.recall * 100).toFixed(2)}%`}
          color="bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300"
          delay={200}
        />
        <StatCard
          icon="⚖️" label="F1 Score"
          value={`${(modelEvaluation.f1_score * 100).toFixed(2)}%`}
          color="bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
          delay={300}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ChartCard title="Land Cover Area Comparison" subtitle="Vegetation vs Non-Vegetation (2024 & 2025)">
          <div className="h-72">
            <Bar data={barData} options={barOptions} />
          </div>
        </ChartCard>
        <ChartCard title="Land Cover Distribution 2025" subtitle="Percentage of total city area">
          <div className="h-72 flex items-center justify-center">
            <div className="w-64 h-64">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ChartCard title="Vegetation Trend" subtitle="Change in coverage between 2024 and 2025">
          <div className="h-72">
            <Line data={lineData} options={lineOptions} />
          </div>
        </ChartCard>
        <ChartCard title="Change Detection Distribution" subtitle="Classification of changed and stable areas">
          <div className="h-72 flex items-center justify-center">
            <div className="w-64 h-64">
              <Doughnut data={changeData} options={{ ...chartDefaults, cutout: '50%' }} />
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Confusion Matrix + Feature Importance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Confusion Matrix */}
        <ChartCard title="Confusion Matrix" subtitle={`${modelEvaluation.testing_samples} testing samples • Kappa: ${modelEvaluation.kappa.toFixed(4)}`}>
          <div className="confusion-matrix">
            {/* Header row */}
            <div />
            <div className="text-center text-xs font-bold text-surface-500 dark:text-surface-400 py-2">
              Predicted<br />Non-Veg
            </div>
            <div className="text-center text-xs font-bold text-surface-500 dark:text-surface-400 py-2">
              Predicted<br />Vegetation
            </div>

            {/* Row 1: Actual Non-Veg */}
            <div className="text-xs font-bold text-surface-500 dark:text-surface-400 flex items-center pr-3">
              Actual<br />Non-Veg
            </div>
            <div className="confusion-cell bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300">
              {confusionMatrix.trueNegative}
              <span className="text-[0.6rem] ml-1 opacity-60">TN</span>
            </div>
            <div className="confusion-cell bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300">
              {confusionMatrix.falsePositive}
              <span className="text-[0.6rem] ml-1 opacity-60">FP</span>
            </div>

            {/* Row 2: Actual Veg */}
            <div className="text-xs font-bold text-surface-500 dark:text-surface-400 flex items-center pr-3">
              Actual<br />Vegetation
            </div>
            <div className="confusion-cell bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300">
              {confusionMatrix.falseNegative}
              <span className="text-[0.6rem] ml-1 opacity-60">FN</span>
            </div>
            <div className="confusion-cell bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300">
              {confusionMatrix.truePositive}
              <span className="text-[0.6rem] ml-1 opacity-60">TP</span>
            </div>
          </div>

          {/* Matrix Summary */}
          <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700 grid grid-cols-2 gap-3">
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-[0.6rem] text-surface-500 uppercase tracking-wider">Training</p>
              <p className="text-sm font-bold text-surface-800 dark:text-surface-200">{modelEvaluation.training_samples}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-[0.6rem] text-surface-500 uppercase tracking-wider">Testing</p>
              <p className="text-sm font-bold text-surface-800 dark:text-surface-200">{modelEvaluation.testing_samples}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-[0.6rem] text-surface-500 uppercase tracking-wider">Trees</p>
              <p className="text-sm font-bold text-surface-800 dark:text-surface-200">{modelEvaluation.number_of_trees}</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
              <p className="text-[0.6rem] text-surface-500 uppercase tracking-wider">Seed</p>
              <p className="text-sm font-bold text-surface-800 dark:text-surface-200">{modelEvaluation.random_seed}</p>
            </div>
          </div>
        </ChartCard>

        {/* Feature Importance */}
        <ChartCard title="Feature Importance" subtitle="Relative contribution of spectral indices to classification">
          <div className="h-56">
            <Bar data={featureData} options={featureOptions} />
          </div>
          <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700 space-y-2">
            {featureImportance.map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: f.color }} />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-surface-800 dark:text-surface-200">{f.name}</span>
                  <span className="text-[0.65rem] text-surface-400 ml-2">{f.fullName}</span>
                </div>
                <span className="text-xs font-bold text-surface-600 dark:text-surface-300">
                  {(f.importance * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <Footer />
    </div>
  );
}
