interface PortraitPlaceholderProps {
  name: string
  compact?: boolean
}

export function PortraitPlaceholder({
  name,
  compact = false,
}: PortraitPlaceholderProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className={`portrait-placeholder ${compact ? 'is-compact' : ''}`}>
      <span className="placeholder-halo" />
      <span className="placeholder-initials">{initials}</span>
      <span className="placeholder-label">Official portrait coming soon</span>
    </div>
  )
}
