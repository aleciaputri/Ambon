export default function Legend({ items, title = 'Legend', floating = false }) {
  const baseClass = floating
    ? 'floating-legend glass-card p-3'
    : 'glass-card p-4';

  return (
    <div className={baseClass}>
      <h4 className="text-xs font-bold text-surface-900 dark:text-white mb-2.5 uppercase tracking-wider">
        {title}
      </h4>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span
              className="w-4 h-4 rounded-md flex-shrink-0 shadow-sm border border-white/30"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-surface-700 dark:text-surface-300 font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
