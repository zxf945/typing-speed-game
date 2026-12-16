type Cell = { x: number; y: number; cell: string }

const PixelBee: React.FC<{
  className?: string
  size?: number
  typingPulse?: number
}> = ({ className = '', size = 4, typingPulse = 0 }) => {
  // Small 8-bit bee sprite: bright head, striped mustard abdomen, sky wings.
  // 0 empty, Y body, H head, S stripe, W wing, w wing shade, K dark,
  // E eye glint, P cheek, M mouth
  const map = [
    '....WWW...........',
    '..WWWWWW..........',
    '..WWWWWWW..K....K.',
    '...wwwwwww..K..K..',
    '............HHHH..',
    '....YYYYYYYHHHHHH.',
    '...YSSYSSYYHHEKHH.',
    '..YYSSYSSYYHHKKHH.',
    '.YYYSSYSSYYHPHHHH.',
    'KYYYSSYSSYY.HMHH..',
    '.YYYSSYSSYY..HH...',
    '..YYSSYSSY........',
    '....YYYYY.........',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    Y: 'var(--gold-2)', // abdomen
    H: 'var(--gold-1)', // head
    S: 'var(--gold-3)', // stripes
    W: 'var(--sky-1)', // wings
    w: 'var(--sky-2)', // wing shade
    K: 'var(--rabbit-eye)', // eye / antennae / stinger
    E: 'var(--paper)', // eye glint
    P: 'var(--pink-1)', // cheek
    M: 'var(--rabbit-eye)', // mouth
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  const isEye = ({ x, y, cell }: Cell) =>
    (cell === 'K' || cell === 'E') &&
    (x === 13 || x === 14) &&
    (y === 6 || y === 7)

  const isWing = ({ cell }: Cell) => cell === 'W' || cell === 'w'

  const wingCells = cells.filter(isWing)
  const bodyCells = cells.filter((cell) => !isWing(cell))

  const renderCell = ({ x, y, cell }: Cell) => (
    <rect
      key={`${x}-${y}`}
      x={x * size}
      y={y * size}
      width={size}
      height={size}
      fill={colors[cell] ?? 'var(--gold-2)'}
      className={isEye({ x, y, cell }) ? 'pixel-bee-eye' : undefined}
    />
  )

  // Remount moving parts on every keystroke so their animations restart.
  const animateTyping = typingPulse > 0

  return (
    <div className={className} aria-label="pixel bee" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          key={`wings-${typingPulse}`}
          className={`pixel-bee-wing ${animateTyping ? 'is-flapping' : ''}`}
        >
          {wingCells.map(renderCell)}
        </g>
        <g
          key={`body-${typingPulse}`}
          className={`pixel-bee-body ${animateTyping ? 'is-buzzing' : ''}`}
        >
          {bodyCells.map(renderCell)}
        </g>
      </svg>
    </div>
  )
}

export default PixelBee
