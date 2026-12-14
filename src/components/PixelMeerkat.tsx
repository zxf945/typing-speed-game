type Cell = { x: number; y: number; cell: string }

const PixelMeerkat: React.FC<{
  className?: string
  size?: number
}> = ({ className = '', size = 4 }) => {
  // Small 8-bit meerkat sprite (tan/brown), standing upright.
  // 0 empty, 1 body, 2 ear/eye mask dark, 3 belly, 4 eye
  const map = [
    '000110000',
    '001111000',
    '001221100',
    '001111000',
    '000111000',
    '000141000',
    '001111100',
    '001333100',
    '001333100',
    '001333100',
    '001111100',
    '001111100',
    '000101000',
    '001010100',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': 'var(--gold-2)', // body
    '2': 'var(--gold-3)', // ears / mask
    '3': 'var(--paper-soft)', // belly
    '4': 'var(--rabbit-eye)', // eyes
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  return (
    <div className={className} aria-label="pixel meerkat" role="img">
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
            cell === '1' && y >= 10
              ? 'var(--gold-3)'
              : (colors[cell] ?? 'var(--gold-2)')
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

export default PixelMeerkat
