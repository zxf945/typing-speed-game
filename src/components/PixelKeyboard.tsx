import { memo, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

type KeyTone = 'gold' | 'coral'

type KeyDef = {
  code: string
  label: string
  width?: number
  tone?: KeyTone
}

const KEY_ROWS: readonly (readonly KeyDef[])[] = [
  [
    { code: 'Escape', label: 'esc', tone: 'gold' },
    { code: 'Digit1', label: '1' },
    { code: 'Digit2', label: '2' },
    { code: 'Digit3', label: '3' },
    { code: 'Digit4', label: '4' },
    { code: 'Digit5', label: '5' },
    { code: 'Digit6', label: '6' },
    { code: 'Digit7', label: '7' },
    { code: 'Digit8', label: '8' },
    { code: 'Digit9', label: '9' },
    { code: 'Digit0', label: '0' },
    { code: 'Minus', label: '-' },
    { code: 'Equal', label: '=' },
    { code: 'Backspace', label: 'bksp', width: 2, tone: 'coral' },
  ],
  [
    { code: 'Tab', label: 'tab', width: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[' },
    { code: 'BracketRight', label: ']' },
    { code: 'Backslash', label: '\\', width: 1.5 },
  ],
  [
    { code: 'CapsLock', label: 'caps', width: 1.75 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';' },
    { code: 'Quote', label: "'" },
    { code: 'Enter', label: 'enter', width: 2.25, tone: 'gold' },
  ],
  [
    { code: 'ShiftLeft', label: 'shift', width: 2.25 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',' },
    { code: 'Period', label: '.' },
    { code: 'Slash', label: '/' },
    { code: 'ShiftRight', label: 'shift', width: 2.75 },
  ],
  [
    { code: 'ControlLeft', label: 'ctrl', width: 1.25 },
    { code: 'MetaLeft', label: 'meta', width: 1.25 },
    { code: 'AltLeft', label: 'alt', width: 1.25 },
    { code: 'Space', label: 'space', width: 6.25 },
    { code: 'AltRight', label: 'alt', width: 1.25 },
    { code: 'MetaRight', label: 'meta', width: 1.25 },
    { code: 'ContextMenu', label: 'menu', width: 1.25 },
    { code: 'ControlRight', label: 'ctrl', width: 1.25 },
  ],
]

const KEY_CODES = new Set(
  KEY_ROWS.flatMap((row) => row.map((keyDef) => keyDef.code)),
)

const KEY_BY_CHAR: Record<string, string> = {
  ' ': 'Space',
  '-': 'Minus',
  '=': 'Equal',
  '[': 'BracketLeft',
  ']': 'BracketRight',
  '\\': 'Backslash',
  ';': 'Semicolon',
  "'": 'Quote',
  ',': 'Comma',
  '.': 'Period',
  '/': 'Slash',
}

const KEY_BY_NAME: Record<string, string> = {
  Escape: 'Escape',
  Esc: 'Escape',
  Enter: 'Enter',
  Backspace: 'Backspace',
  Tab: 'Tab',
  CapsLock: 'CapsLock',
  Shift: 'ShiftLeft',
  Control: 'ControlLeft',
  Alt: 'AltLeft',
  AltGraph: 'AltRight',
  Meta: 'MetaLeft',
  OS: 'MetaLeft',
  ContextMenu: 'ContextMenu',
}

const resolveKeyCode = (event: KeyboardEvent): string | null => {
  const { code, key } = event
  if (KEY_CODES.has(code)) return code

  const numpadDigit = /^Numpad([0-9])$/.exec(code)
  if (numpadDigit) return `Digit${numpadDigit[1]}`
  if (code === 'NumpadEnter') return 'Enter'

  if (key.length === 1) {
    if (/[a-z]/i.test(key)) return `Key${key.toUpperCase()}`
    if (/[0-9]/.test(key)) return `Digit${key}`
    return KEY_BY_CHAR[key] ?? null
  }

  return KEY_BY_NAME[key] ?? null
}

type ShardSpec = {
  clipPath: string
  dx: number
  dy: number
  rot: number
}

type DustSpec = {
  left: number
  top: number
  dx: number
  dy: number
  rot: number
  delay: number
  size: 'sm' | 'md' | 'lg'
}

const SHARD_COLS = 6
const SHARD_ROWS = 5
const DUST_COUNT = 20

// Stable pseudo-random source so every render builds the exact same fragments.
const noise = (seed: number) => {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

const buildFractures = () => {
  // A jittered lattice partitions the keycap into 30 fine irregular chips.
  const lattice: { x: number; y: number }[][] = []
  for (let row = 0; row <= SHARD_ROWS; row += 1) {
    const points: { x: number; y: number }[] = []
    for (let col = 0; col <= SHARD_COLS; col += 1) {
      const onEdgeX = col === 0 || col === SHARD_COLS
      const onEdgeY = row === 0 || row === SHARD_ROWS
      points.push({
        x:
          (col / SHARD_COLS) * 100 +
          (onEdgeX ? 0 : (noise(col * 13 + row * 29) - 0.5) * 6.8),
        y:
          (row / SHARD_ROWS) * 100 +
          (onEdgeY ? 0 : (noise(col * 17 + row * 43 + 7) - 0.5) * 10.4),
      })
    }
    lattice.push(points)
  }

  const shards: ShardSpec[] = []
  for (let row = 0; row < SHARD_ROWS; row += 1) {
    for (let col = 0; col < SHARD_COLS; col += 1) {
      const tl = lattice[row][col]
      const tr = lattice[row][col + 1]
      const br = lattice[row + 1][col + 1]
      const bl = lattice[row + 1][col]
      const index = row * SHARD_COLS + col
      const nx = ((tl.x + tr.x + br.x + bl.x) / 400 - 0.5) * 2
      const ny = ((tl.y + tr.y + br.y + bl.y) / 400 - 0.5) * 2

      // Fan chips out radially with per-chip distance and spin variation so the
      // break reads as distinct pieces with clear air between them.
      const dist = 0.86 + noise(index * 23 + 5) * 0.46
      const dx = (nx * 1.04 + (noise(index * 7 + 1) - 0.5) * 0.62) * dist
      const dy = (ny * 0.84 - 0.1 + (noise(index * 11 + 5) - 0.5) * 0.54) * dist
      const rot = nx * 24 + ny * 18 + (noise(index * 19 + 3) - 0.5) * 72

      shards.push({
        clipPath:
          `polygon(${tl.x.toFixed(2)}% ${tl.y.toFixed(2)}%, ` +
          `${tr.x.toFixed(2)}% ${tr.y.toFixed(2)}%, ` +
          `${br.x.toFixed(2)}% ${br.y.toFixed(2)}%, ` +
          `${bl.x.toFixed(2)}% ${bl.y.toFixed(2)}%)`,
        dx: Number(dx.toFixed(2)),
        dy: Number(dy.toFixed(2)),
        rot: Math.round(rot),
      })
    }
  }

  // Trace every lattice edge as a hairline crack shown just before the break.
  let cracks = ''
  for (let row = 0; row <= SHARD_ROWS; row += 1) {
    for (let col = 0; col <= SHARD_COLS; col += 1) {
      const point = lattice[row][col]
      cracks += `${col === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)} `
    }
  }
  for (let col = 0; col <= SHARD_COLS; col += 1) {
    for (let row = 0; row <= SHARD_ROWS; row += 1) {
      const point = lattice[row][col]
      cracks += `${row === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)} `
    }
  }

  return { shards, cracks: cracks.trim() }
}

const buildDust = (): DustSpec[] => {
  const dust: DustSpec[] = []
  for (let index = 0; index < DUST_COUNT; index += 1) {
    const left = 6 + noise(index * 23 + 11) * 88
    const top = 8 + noise(index * 31 + 17) * 84
    const nx = (left - 50) / 50
    const ny = (top - 50) / 50
    const spread = 0.55 + noise(index * 41 + 5) * 0.5
    const dx = nx * spread * 0.9 + (noise(index * 5 + 2) - 0.5) * 0.65
    const dy = ny * spread * 0.55 - 0.3 + (noise(index * 13 + 9) - 0.5) * 0.55
    const rot = Math.round((noise(index * 17 + 4) - 0.5) * 180)
    const delay = Math.round(noise(index * 53 + 3) * 110)
    const sizeRoll = noise(index * 61 + 7)
    const size = sizeRoll > 0.74 ? 'lg' : sizeRoll < 0.28 ? 'sm' : 'md'

    dust.push({
      left: Number(left.toFixed(1)),
      top: Number(top.toFixed(1)),
      dx: Number(dx.toFixed(2)),
      dy: Number(dy.toFixed(2)),
      rot,
      delay,
      size,
    })
  }
  return dust
}

const { shards: SHARDS, cracks: CRACK_PATH } = buildFractures()
const DUST = buildDust()

const DUST_COLORS: Record<KeyTone | 'default', readonly string[]> = {
  default: [
    'var(--surface-hi)',
    'var(--surface)',
    'var(--ink)',
    'var(--highlight)',
  ],
  gold: [
    'var(--gold-1)',
    'var(--gold-2)',
    'var(--gold-1)',
    'var(--rabbit-eye)',
  ],
  coral: [
    'var(--coral-1)',
    'var(--coral-2)',
    'var(--coral-1)',
    'var(--rabbit-eye)',
  ],
}

type CustomStyle = CSSProperties & Record<`--${string}`, string | number>

const Keycap = memo(
  ({ keyDef, strikes }: { keyDef: KeyDef; strikes: number }) => {
    const { code, label, width = 1, tone } = keyDef
    const toneClass = tone ? `keycap--${tone}` : ''
    const wasStruck = strikes > 0
    const dustColors = DUST_COLORS[tone ?? 'default']

    return (
      <span
        className={`keyboard__key ${wasStruck ? 'is-hit' : ''}`}
        style={{ flexGrow: width }}
        data-key={code}
      >
        {/* Remounting this wrapper on every strike replays the discrete shatter. */}
        <span
          key={strikes}
          className={`keyboard__visual ${wasStruck ? 'is-struck' : ''}`}
        >
          <span className={`keycap keycap--base ${toneClass}`}>{label}</span>
          {wasStruck ? (
            <>
              <span className="keycap-cracks" aria-hidden="true">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d={CRACK_PATH} vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              <span className="keycap-shards" aria-hidden="true">
                {SHARDS.map((shard, index) => (
                  <span
                    key={index}
                    className={`keycap keycap--shard ${toneClass}`}
                    style={
                      {
                        clipPath: shard.clipPath,
                        '--dx': shard.dx,
                        '--dy': shard.dy,
                        '--rot': `${shard.rot}deg`,
                      } as CustomStyle
                    }
                  >
                    {label}
                  </span>
                ))}
              </span>
              <span className="keycap-dust" aria-hidden="true">
                {DUST.map((dust, index) => (
                  <span
                    key={index}
                    className={`keycap__dust-pixel keycap__dust-pixel--${dust.size}`}
                    style={
                      {
                        left: `${dust.left}%`,
                        top: `${dust.top}%`,
                        animationDelay: `${dust.delay}ms`,
                        '--dx': dust.dx,
                        '--dy': dust.dy,
                        '--rot': `${dust.rot}deg`,
                        '--dust-color': dustColors[index % dustColors.length],
                      } as CustomStyle
                    }
                  />
                ))}
              </span>
              <span
                className="keycap-ring keycap-ring--burst"
                aria-hidden="true"
              />
              <span
                className="keycap-ring keycap-ring--reform"
                aria-hidden="true"
              />
            </>
          ) : null}
        </span>
      </span>
    )
  },
)

Keycap.displayName = 'Keycap'

const PixelKeyboard = () => {
  const [strikes, setStrikes] = useState<Record<string, number>>({})

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return
      const code = resolveKeyCode(event)
      if (!code) return
      setStrikes((prev) => ({ ...prev, [code]: (prev[code] ?? 0) + 1 }))
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <section className="keyboard" aria-hidden="true">
      <div className="keyboard__deck">
        {KEY_ROWS.map((row, rowIndex) => (
          <div className="keyboard__row" key={rowIndex}>
            {row.map((keyDef) => (
              <Keycap
                key={keyDef.code}
                keyDef={keyDef}
                strikes={strikes[keyDef.code] ?? 0}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default PixelKeyboard
