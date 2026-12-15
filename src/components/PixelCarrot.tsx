type Cell = { x: number; y: number; cell: string }

const PixelCarrot: React.FC<{
  className?: string
  size?: number
}> = ({ className = '', size = 4 }) => {
  // Small 8-bit carrot sprite (orange root, green leaves).
  // 0 empty, 1 root, 2 leaves, 3 root shade
  const map = [
    '0000202000',
    '0002222000',
    '0000110000',
    '0011111100',
    '0011131100',
    '0111111110',
    '0111311110',
    '0011111110',
    '0001111100',
    '0001111000',
    '0000111000',
    '0000010000',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': 'var(--coral-2)', // root
    '2': 'var(--grass-2)', // leaves
    '3': 'var(--coral-3)', // root shade
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  return (
    <div className={className} aria-label="pixel carrot" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {cells.map(({ x, y, cell }) => (
          <rect
            key={`${x}-${y}`}
            x={x * size}
            y={y * size}
            width={size}
            height={size}
            fill={colors[cell]}
          />
        ))}
      </svg>
    </div>
  )
}

export default PixelCarrot
