type Cell = { x: number; y: number; cell: string }

const PixelChick: React.FC<{
  className?: string
  size?: number
}> = ({ className = '', size = 4 }) => {
  // Small 8-bit chick sprite (yellow).
  // 0 empty, 1 body, 2 eye, 3 beak, 4 feet
  const map = [
    '0000110000',
    '0001111000',
    '0011111100',
    '0111111110',
    '0112111210',
    '0111111110',
    '0011331100',
    '0001111000',
    '0001111000',
    '0001010100',
    '0010101010',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': 'var(--gold-1)', // body
    '2': 'var(--rabbit-eye)', // eyes
    '3': 'var(--coral-2)', // beak
    '4': 'var(--coral-3)', // feet
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  return (
    <div className={className} aria-label="pixel chick" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {cells.map(({ x, y, cell }) => {
          // Slight shade on lower body for depth.
          const fill =
            cell === '1' && y >= 7
              ? 'var(--gold-2)'
              : (colors[cell] ?? 'var(--gold-1)')
          return (
            <rect
              key={`${x}-${y}`}
              x={x * size}
              y={y * size}
              width={size}
              height={size}
              fill={fill}
            />
          )
        })}
      </svg>
    </div>
  )
}

export default PixelChick
