export default function Avatar({ initials, color = '#6c63ff', size = 'md', online }) {
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base', xl: 'w-16 h-16 text-xl' }
  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`${sizes[size]} rounded-full flex items-center justify-center font-bold text-white select-none`}
        style={{ backgroundColor: color + '33', border: `2px solid ${color}55`, color }}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-orbit-card ${online === 'Online' ? 'bg-orbit-green' : online === 'Away' ? 'bg-orbit-orange' : 'bg-orbit-muted'}`} />
      )}
    </div>
  )
}
