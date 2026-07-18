export default function Footer() {
  return (
    <footer className="mt-8 border-t border-surface-200/50 dark:border-surface-700/30">
      <div className="px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-bg-primary flex items-center justify-center">
              <span className="text-white text-xs">🌍</span>
            </div>
            <div>
              <p className="text-xs font-bold text-surface-700 dark:text-surface-300">GeoAI WebGIS</p>
              <p className="text-[0.6rem] text-surface-400">Vegetation Change Analysis</p>
            </div>
          </div>

          <p className="text-[0.65rem] text-surface-400 dark:text-surface-500 text-center">
            © 2025 GeoAI Research Team • Capstone Project • Remote Sensing & GIS
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="text-[0.65rem] text-surface-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              Documentation
            </a>
            <a href="#" className="text-[0.65rem] text-surface-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
