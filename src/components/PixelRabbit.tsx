type Cell = { x: number; y: number; cell: string }

const PixelRabbit: React.FC<{
  className?: string
  size?: number
  typingPulse?: number
}> = ({ className = '', size = 4, typingPulse = 0 }) => {
  // 8-bit sitting rabbit sprite (pink), inspired by game-asset pixel style.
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
    '1': 'var(--pink-2)', // body base
    '2': 'var(--rabbit-eye)', // eyes
    '3': 'var(--pink-1)', // inner ear / nose
  }
  // 3-band shading: base above the hips, shade band on the legs (y >= 12).
  const bodyFill = (y: number) => (y >= 12 ? 'var(--pink-3)' : 'var(--pink-2)')

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  const isLeftEar = ({ x, y }: Cell) => y <= 4 && x >= 2 && x <= 5
  const isRightEar = ({ x, y }: Cell) => y <= 4 && x >= 8

  const leftEar = cells.filter(isLeftEar)
  const rightEar = cells.filter(isRightEar)
  const eyes = cells.filter(({ cell }) => cell === '2')
  const body = cells.filter(
    (cell) => cell.cell !== '2' && !isLeftEar(cell) && !isRightEar(cell),
  )

  const renderCell = ({ x, y, cell }: Cell) => {
    const isEye = cell === '2'
    return (
      <rect
        key={`${x}-${y}`}
        x={x * size}
        y={y * size}
        width={size}
        height={size}
        fill={cell === '1' ? bodyFill(y) : colors[cell]}
        className={isEye ? 'pixel-rabbit-eye' : undefined}
      />
    )
  }

  // Remount ears and eyes on every keystroke so their animations restart.
  const animateTyping = typingPulse > 0
  const earClass = (side: 'left' | 'right') =>
    [
      'pixel-rabbit-ear',
      `pixel-rabbit-ear--${side}`,
      animateTyping ? 'is-wiggling' : '',
    ]
      .filter(Boolean)
      .join(' ')

  const eyeClass = ['pixel-rabbit-eyes', animateTyping ? 'is-darting' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className} aria-label="pixel rabbit" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g key={`ear-left-${typingPulse}`} className={earClass('left')}>
          {leftEar.map(renderCell)}
        </g>
        <g key={`ear-right-${typingPulse}`} className={earClass('right')}>
          {rightEar.map(renderCell)}
        </g>
        <g key={`eyes-${typingPulse}`} className={eyeClass}>
          {eyes.map(renderCell)}
        </g>
        {body.map(renderCell)}
      </svg>
    </div>
  )
}

export default PixelRabbit
