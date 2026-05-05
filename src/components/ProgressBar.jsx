export default function ProgressBar({ value = 0, color = '#6c63ff', height = 6, showLabel = false }) {
  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs text-orbit-subtext mb-1">
          <span>Progress</span><span>{value}%</span>
        </div>
      )}
      <div className="w-full rounded-full bg-orbit-border overflow-hidden" style={{ height }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  )
}
