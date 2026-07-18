export default function ChartCard({ title, subtitle, children, className = '' }) {
  return (
    <div className={`glass-card p-5 md:p-6 ${className}`}>
      <div className="mb-4">
        <h3 className="text-sm font-bold text-surface-900 dark:text-white">{title}</h3>
        {subtitle && (
          <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="relative">
        {children}
      </div>
    </div>
  );
}
