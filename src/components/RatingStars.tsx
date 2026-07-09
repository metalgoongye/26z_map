const STAR = (
  <path d="M12 2.5l2.95 5.98 6.6.96-4.78 4.65 1.13 6.57L12 17.56l-5.9 3.1 1.13-6.57L2.45 9.44l6.6-.96z" />
)

function Star({ fill, size }: { fill: number; size: number }) {
  const pct = Math.max(0, Math.min(1, fill)) * 100
  return (
    <span className="relative inline-block" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#D4D4D8" className="absolute inset-0">
        {STAR}
      </svg>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#F59E0B">
          {STAR}
        </svg>
      </span>
    </span>
  )
}

interface Props {
  value: number
  /** 주어지면 입력 모드 (0.5 단위) */
  onChange?: (v: number) => void
  size?: number
}

export default function RatingStars({ value, onChange, size = 18 }: Props) {
  const stars = [1, 2, 3, 4, 5]
  if (!onChange) {
    return (
      <span className="inline-flex items-center gap-0.5">
        {stars.map((i) => (
          <Star key={i} fill={value - (i - 1)} size={size} />
        ))}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-0.5">
      {stars.map((i) => (
        <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
          <Star fill={value - (i - 1)} size={size} />
          <button
            type="button"
            aria-label={`${i - 0.5}점`}
            onClick={() => onChange(i - 0.5)}
            className="absolute inset-y-0 left-0 w-1/2 cursor-pointer"
          />
          <button
            type="button"
            aria-label={`${i}점`}
            onClick={() => onChange(i)}
            className="absolute inset-y-0 right-0 w-1/2 cursor-pointer"
          />
        </span>
      ))}
    </span>
  )
}
