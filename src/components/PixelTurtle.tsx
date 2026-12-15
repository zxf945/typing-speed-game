type Cell = { x: number; y: number; cell: string }

const PixelTurtle: React.FC<{
  className?: string
  size?: number
  typingPulse?: number
}> = ({ className = '', size = 4, typingPulse = 0 }) => {
  // Small 8-bit turtle sprite (green), facing right with a patterned shell.
  // 0 empty, 1 shell base, 2 shell pattern, 3 skin (head/legs/tail), 4 eye
  const map = [
    '00001111100000',
    '00112121210000',
    '01212121210330',
    '01121212113343',
    '01212121213330',
    '31121212113300',
    '00112121210000',
    '00330003300000',
    '00330003300000',
  ] as const

  const width = Math.max(...map.map((row) => row.length))
  const rows = map.map((row) => row.padEnd(width, '0'))

  const colors: Record<string, string> = {
    '1': 'var(--grass-2)', // shell base
    '2': 'var(--grass-3)', // shell pattern
    '3': 'var(--grass-1)', // skin
    '4': 'var(--rabbit-eye)', // eye
  }

  const cells: Cell[] = rows.flatMap((row, y) =>
    row
      .split('')
      .map((cell, x) => ({ x, y, cell }))
      .filter(({ cell }) => cell !== '0'),
  )

  const isLeg = ({ y }: Cell) => y >= 7
  const isRearLeg = (cell: Cell) => isLeg(cell) && cell.x < 6
  const isFrontLeg = (cell: Cell) => isLeg(cell) && cell.x >= 6
  const isHead = ({ x, y }: Cell) => y >= 2 && y <= 5 && x >= 10
  const isTail = ({ x, y }: Cell) => x === 0 && y === 5
  const isEye = ({ cell }: Cell) => cell === '4'

  const rearLegs = cells.filter(isRearLeg)
  const frontLegs = cells.filter(isFrontLeg)
  const head = cells.filter(isHead)
  const body = cells.filter(
    (cell) =>
      !isRearLeg(cell) && !isFrontLeg(cell) && !isHead(cell) && !isTail(cell),
  )
  const tail = cells.filter(isTail)

  const renderCell = ({ x, y, cell }: Cell) => (
    <rect
      key={`${x}-${y}`}
      x={x * size}
      y={y * size}
      width={size}
      height={size}
      fill={colors[cell]}
      className={isEye({ x, y, cell }) ? 'pixel-turtle-eye' : undefined}
    />
  )

  // Remount moving parts on every keystroke so their animations restart.
  const animateTyping = typingPulse > 0

  return (
    <div className={className} aria-label="pixel turtle" role="img">
      <svg
        width={width * size}
        height={rows.length * size}
        viewBox={`0 0 ${width * size} ${rows.length * size}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {body.map(renderCell)}
        {tail.map(renderCell)}
        <g
          key={`head-${typingPulse}`}
          className={`pixel-turtle-head ${animateTyping ? 'is-bobbing' : ''}`}
        >
          {head.map(renderCell)}
        </g>
        <g
          key={`legs-rear-${typingPulse}`}
          className={`pixel-turtle-legs pixel-turtle-legs--rear ${
            animateTyping ? 'is-kicking' : ''
          }`}
        >
          {rearLegs.map(renderCell)}
        </g>
        <g
          key={`legs-front-${typingPulse}`}
          className={`pixel-turtle-legs pixel-turtle-legs--front ${
            animateTyping ? 'is-kicking' : ''
          }`}
        >
          {frontLegs.map(renderCell)}
        </g>
      </svg>
    </div>
  )
}

export default PixelTurtle
