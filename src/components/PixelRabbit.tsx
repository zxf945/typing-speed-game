const PixelRabbit: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 6,
}) => {
  // 8-bit sitting rabbit sprite (purple), inspired by game-asset pixel style.
  // 0 empty, 1 body, 2 eye, 3 inner ear / nose
  const map = [
    '00110000001100',
    '00131000013100',
    '00131000013100',
    '00131000013100',
    '00111100111100',
    '01111111111110',
    '11111111111111',
    '11211111111211',
    '11111111111111',
    '11111133111111',
    '11111111111111',
    '01111111111110',
    '00111111111100',
    '00110111101100',
    '01100111100110',
    '01100111100110',
  ] as const

  const width = Math.max(...map.map((r) => r.length))
  const rows = map.map((r) => r.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': '#a855f7', // body
    '2': '#111827', // eyes
    '3': '#f0abfc', // inner ear / nose
  }

  return (
    <div className={className} aria-label="pixel rabbit" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {rows.flatMap((row, y) =>
          row.split('').map((cell, x) => {
            if (cell === '0') return null
            const isEye = cell === '2'
            return (
              <rect
                key={`${x}-${y}`}
                x={x * size}
                y={y * size}
                width={size}
                height={size}
                fill={colors[cell]}
                className={isEye ? 'pixel-rabbit-eye' : undefined}
              />
            )
          }),
        )}
      </svg>
    </div>
  )
}

export default PixelRabbit
