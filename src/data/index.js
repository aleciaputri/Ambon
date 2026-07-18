// ===== REAL STATISTICS DATA FROM CSV FILES =====

// From Luas_Kelas_RF_Ambon_2024.csv & 2025.csv
export const classAreaData = {
  2024: {
    vegetation: { area_ha: 24201.69, area_km2: 242.02, percentage: 79.57 },
    nonVegetation: { area_ha: 6052.93, area_km2: 60.53, percentage: 19.90 },
  },
  2025: {
    vegetation: { area_ha: 24877.84, area_km2: 248.78, percentage: 81.80 },
    nonVegetation: { area_ha: 5489.94, area_km2: 54.90, percentage: 18.05 },
  },
};

// From Luas_Change_Map_RF_Ambon_2024_2025.csv
export const changeMapData = {
  tetapNonVegetasi: { area_ha: 4797.94, area_km2: 47.98, percentage: 15.78, code: 0, label: 'Stable Non-Vegetation' },
  gainVegetasi:     { area_ha: 1249.97, area_km2: 12.50, percentage: 4.11,  code: 1, label: 'Vegetation Gain' },
  lossVegetasi:     { area_ha: 689.67,  area_km2: 6.90,  percentage: 2.27,  code: 2, label: 'Vegetation Loss' },
  tetapVegetasi:    { area_ha: 23470.64, area_km2: 234.71, percentage: 77.17, code: 3, label: 'Stable Vegetation' },
};

// From Ringkasan_Perubahan_Kuantitatif_Ambon_2024_2025.csv
export const changeSummary = {
  gainArea_ha: 1249.97,
  lossArea_ha: 689.67,
  netChange_ha: 676.15,
  changePercentage: 2.79,
  cityArea_ha: 30414.18,
  stableNonVeg_ha: 4797.94,
  stableVeg_ha: 23470.64,
  veg2024_ha: 24201.69,
  veg2025_ha: 24877.84,
  vegPercent2024: 79.57,
  vegPercent2025: 81.80,
};

// From Evaluasi_APRF_RF_Ambon_2024_2025.csv
export const modelEvaluation = {
  overall_accuracy: 0.9596,
  kappa: 0.9192,
  f1_score: 0.9608,
  precision: 0.9245,
  recall: 1.0,
  number_of_trees: 150,
  training_samples: 201,
  testing_samples: 99,
  true_positive: 49,
  true_negative: 46,
  false_positive: 4,
  false_negative: 0,
  random_seed: 42,
};

// Confusion matrix derived from evaluation data
export const confusionMatrix = {
  truePositive: 49,
  trueNegative: 46,
  falsePositive: 4,
  falseNegative: 0,
  labels: ['Non-Vegetation', 'Vegetation'],
};

// Feature importance (representative values from spectral indices)
export const featureImportance = [
  { name: 'NDVI', fullName: 'Normalized Difference Vegetation Index', importance: 0.35, color: '#22c55e' },
  { name: 'NDWI', fullName: 'Normalized Difference Water Index', importance: 0.25, color: '#3b82f6' },
  { name: 'NDBI', fullName: 'Normalized Difference Built-up Index', importance: 0.22, color: '#f59e0b' },
  { name: 'BSI', fullName: 'Bare Soil Index', importance: 0.18, color: '#ef4444' },
];

// Spectral bands used
export const spectralBands = [
  { name: 'B2', wavelength: '490nm', description: 'Blue', color: '#3b82f6' },
  { name: 'B3', wavelength: '560nm', description: 'Green', color: '#22c55e' },
  { name: 'B4', wavelength: '665nm', description: 'Red', color: '#ef4444' },
  { name: 'B8', wavelength: '842nm', description: 'NIR', color: '#8b5cf6' },
  { name: 'B11', wavelength: '1610nm', description: 'SWIR 1', color: '#f59e0b' },
  { name: 'B12', wavelength: '2190nm', description: 'SWIR 2', color: '#ec4899' },
];

// Dashboard quick stats
export const quickStats = [
  { id: 'study-area', label: 'Study Area', value: 'Ambon City', icon: '🗺️', color: 'bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300' },
  { id: 'dataset', label: 'Dataset', value: 'Sentinel-2', icon: '🛰️', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' },
  { id: 'year', label: 'Analysis Period', value: '2024–2025', icon: '📅', color: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300' },
  { id: 'veg-area', label: 'Vegetation 2025', value: '248.78 km²', subtitle: '81.80%', icon: '🌿', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' },
  { id: 'non-veg-area', label: 'Non-Vegetation 2025', value: '54.90 km²', subtitle: '18.05%', icon: '🏗️', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' },
  { id: 'accuracy', label: 'Model Accuracy', value: '95.96%', subtitle: 'Random Forest', icon: '🎯', color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300' },
];

// Map center for Ambon City
export const AMBON_CENTER = [-3.6954, 128.1814];
export const AMBON_ZOOM = 12;

// Navigation items
export const navItems = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/map', label: 'Map', icon: '🗺️' },
  { path: '/change-detection', label: 'Change Detection', icon: '🔄' },
  { path: '/statistics', label: 'Statistics', icon: '📈' },
  { path: '/about', label: 'About', icon: 'ℹ️' },
];

// Dummy GeoJSON for map layers (simplified Ambon boundary)
export const ambonBoundaryUrl = '/data/ambon_boundary.geojson';

// Analysis summary for dashboard
export const analysisSummary = [
  {
    title: 'Vegetation Gain Detected',
    description: 'Net increase of 676.15 ha in vegetation cover from 2024 to 2025.',
    type: 'positive',
    date: '2025',
  },
  {
    title: 'Model Performance',
    description: 'Random Forest classifier achieved 95.96% overall accuracy with 150 trees.',
    type: 'info',
    date: '2024–2025',
  },
  {
    title: 'Change Hotspots',
    description: '1,249.97 ha of vegetation gain and 689.67 ha of vegetation loss identified.',
    type: 'warning',
    date: '2024–2025',
  },
];

// Project team
export const projectTeam = [
  { name: 'Research Supervisor', role: 'Project Advisor', affiliation: 'Universitas' },
  { name: 'Student Researcher', role: 'Lead Developer & Analyst', affiliation: 'GIS & Remote Sensing' },
  { name: 'GIS Specialist', role: 'Spatial Analysis', affiliation: 'Geography Department' },
];

// References
export const references = [
  'Breiman, L. (2001). Random Forests. Machine Learning, 45(1), 5-32.',
  'Gorelick, N., et al. (2017). Google Earth Engine: Planetary-scale geospatial analysis for everyone. Remote Sensing of Environment.',
  'Drusch, M., et al. (2012). Sentinel-2: ESA\'s Optical High-Resolution Mission. Remote Sensing of Environment.',
  'Tucker, C.J. (1979). Red and photographic infrared linear combinations for monitoring vegetation. Remote Sensing of Environment.',
];

// Methodology steps
export const methodologySteps = [
  {
    step: 1,
    title: 'Data Acquisition',
    description: 'Sentinel-2 satellite imagery (Level-2A) acquired for 2024 and 2025 from Google Earth Engine. Bands B2, B3, B4, B8, B11, and B12 were selected.',
  },
  {
    step: 2,
    title: 'Pre-processing',
    description: 'Cloud masking, atmospheric correction, and composite generation using median pixel values over the study period.',
  },
  {
    step: 3,
    title: 'Feature Engineering',
    description: 'Computation of spectral indices: NDVI, NDWI, NDBI, and BSI from the Sentinel-2 bands to enhance vegetation discrimination.',
  },
  {
    step: 4,
    title: 'Training & Classification',
    description: 'Random Forest model trained with 201 samples and 150 decision trees. Binary classification: Vegetation (1) vs Non-Vegetation (0).',
  },
  {
    step: 5,
    title: 'Accuracy Assessment',
    description: 'Model validated using 99 testing samples achieving 95.96% overall accuracy, 0.92 Kappa coefficient, and 0.96 F1-Score.',
  },
  {
    step: 6,
    title: 'Change Detection',
    description: 'Post-classification comparison between 2024 and 2025 maps to identify vegetation gain, loss, and stable areas.',
  },
];
