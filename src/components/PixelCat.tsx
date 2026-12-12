const PixelCat: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 6,
}) => {
  const map = [
    '0100000010',
    '1110000111',
    '1111111111',
    '1121111211',
    '1111221111',
    '1111111111',
    '1111111111',
    '0111111110',
    '0101001010',
  ] as const

  const colors: Record<string, string> = {
    '1': '#a855f7',
    '2': '#111827',
  }

  return (
    <div className={className} aria-label="pixel cat" role="img">
      <svg
        width={map[0].length * size}
        height={map.length * size}
        viewBox={`0 0 ${map[0].length * size} ${map.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {map.flatMap((row, y) =>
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
                className={isEye ? 'pixel-cat-eye' : undefined}
              />
            )
          }),
        )}
      </svg>
    </div>
  )
}

export default PixelCat
