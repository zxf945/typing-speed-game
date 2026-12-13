import useDarkMode from '../hooks/useDarkMode'
import useSound from 'use-sound'
import lightOff from '../assets/light-off.mp3'
import lightON from '../assets//light-on.mp3'
import PixelIcon from './PixelIcon'

const ModeSwitchButton: React.FC<{ className?: string }> = ({ className }) => {
  const [isDark, setIsDark] = useDarkMode()
  const [playDark] = useSound(lightOff)
  const [playLight] = useSound(lightON)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur()
    if (isDark) {
      playLight()
    } else {
      playDark()
    }
    setIsDark((prev) => !prev)
  }

  return (
    <button
      type="button"
      className={`btn-icon ${className ?? ''}`}
      onClick={handleClick}
      aria-label={isDark ? 'Switch to day palette' : 'Switch to night palette'}
      aria-pressed={isDark}
    >
      <PixelIcon name={isDark ? 'moon' : 'sun'} />
    </button>
  )
}

export default ModeSwitchButton
