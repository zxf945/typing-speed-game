import PixelIcon from './PixelIcon'

const RestartButton: React.FC<{
  onRestart: () => void
  className?: string
}> = ({ onRestart: handleRestart, className }) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur()
    handleRestart()
  }

  return (
    <button
      type="button"
      className={`btn ${className ?? ''}`}
      onClick={handleClick}
      aria-label="Restart round"
    >
      <PixelIcon name="back" />
      <span>Restart</span>
    </button>
  )
}
export default RestartButton
