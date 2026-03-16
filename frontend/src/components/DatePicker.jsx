export default function DatePicker({ dateRange, onChange }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <input
        type="date"
        value={dateRange.start}
        onChange={(e) => onChange({ ...dateRange, start: e.target.value })}
        className="glass-light rounded-xl px-3 py-2 t-body text-xs focus:ring-2 focus:ring-primary-500/50 focus:outline-none bg-transparent"
      />
      <span className="t-muted text-xs">to</span>
      <input
        type="date"
        value={dateRange.end}
        onChange={(e) => onChange({ ...dateRange, end: e.target.value })}
        className="glass-light rounded-xl px-3 py-2 t-body text-xs focus:ring-2 focus:ring-primary-500/50 focus:outline-none bg-transparent"
      />
    </div>
  );
}
