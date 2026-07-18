export default function StatCard({ icon, label, value, subtitle, color, delay = 0 }) {
  return (
    <div
      className={`glass-card p-4 md:p-5 opacity-0 animate-fade-in-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-start gap-3">
        <div className={`stat-icon ${color} rounded-xl`}>
          <span className="text-xl">{icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[0.7rem] font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-lg md:text-xl font-bold text-surface-900 dark:text-white leading-tight truncate">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
