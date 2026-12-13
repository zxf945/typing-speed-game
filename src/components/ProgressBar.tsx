const STEPS = 6

const ProgressBar: React.FC<{ ratio: number }> = ({ ratio }) => {
  const clamped = Math.min(1, Math.max(0, ratio))
  const step = Math.ceil(clamped * STEPS)
  const tone = step > 3 ? 'ok' : step > 1 ? 'warn' : 'danger'

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="time left"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
    >
      <div
        className={`progress__fill is-${tone}`}
        style={{ width: `${(step / STEPS) * 100}%` }}
      />
    </div>
  )
}

export default ProgressBar
