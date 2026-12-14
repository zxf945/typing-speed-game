type Cell = { x: number; y: number; cell: string }

const PixelFox: React.FC<{
  className?: string
  size?: number
}> = ({ className = '', size = 4 }) => {
  // Small 8-bit fox sprite (orange/coral).
  // 0 empty, 1 body, 2 inner ear, 3 dark outline/shade, 4 eye/nose
  const map = [
    '0300000030',
    '0320000230',
    '0321001230',
    '0111111110',
    '0111111110',
    '0114111410',
    '0111441110',
    '0011111100',
    '0001111000',
    '0001001000',
    '0010000100',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': 'var(--coral-2)', // body
    '2': 'var(--coral-1)', // inner ear
    '3': 'var(--coral-3)', // outline / shade
    '4': 'var(--rabbit-eye)', // eyes / nose
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  return (
    <div className={className} aria-label="pixel fox" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {cells.map(({ x, y, cell }) => {
          // Slight shade on lower body/legs for depth.
          const fill =
            cell === '1' && y >= 8
              ? 'var(--coral-3)'
              : (colors[cell] ?? 'var(--coral-2)')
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

export default PixelFox
