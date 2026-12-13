type IconName = 'clock' | 'cross' | 'back' | 'sun' | 'moon'

/**
 * 8x8 silhouette-first icon maps (one concept per icon).
 * Rendered at the shared sprite scale (x4 → 32 CSS px) with crisp edges.
 */
const ICONS: Record<IconName, readonly string[]> = {
  clock: [
    '00111100',
    '01111110',
    '11100111',
    '11011011',
    '11011011',
    '11100111',
    '01111110',
    '00111100',
  ],
  cross: [
    '11000011',
    '01100110',
    '00111100',
    '00011000',
    '00011000',
    '00111100',
    '01100110',
    '11000011',
  ],
  back: [
    '00001000',
    '00011000',
    '00110000',
    '01111110',
    '01111110',
    '00110000',
    '00011000',
    '00001000',
  ],
  sun: [
    '10011001',
    '01011010',
    '00111100',
    '11111111',
    '11111111',
    '00111100',
    '01011010',
    '10011001',
  ],
  moon: [
    '00111100',
    '01111100',
    '11111000',
    '11110000',
    '11110000',
    '11111000',
    '01111100',
    '00111100',
  ],
}

const PixelIcon: React.FC<{
  name: IconName
  size?: number
  className?: string
  label?: string
}> = ({ name, size = 4, className, label }) => {
  const map = ICONS[name]
  const width = Math.max(...map.map((row) => row.length))
  const height = map.length
  const cells = map.flatMap((row, y) =>
    row
      .padEnd(width, '0')
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell === '1'),
  )

  return (
    <span className={`sprite ${className ?? ''}`}>
      <svg
        width={width * size}
        height={height * size}
        viewBox={`0 0 ${width * size} ${height * size}`}
        shapeRendering="crispEdges"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        {cells.map(({ x, y }) => (
          <rect
            key={`${x}-${y}`}
            x={x * size}
            y={y * size}
            width={size}
            height={size}
            fill="currentColor"
          />
        ))}
      </svg>
    </span>
  )
}

export default PixelIcon
