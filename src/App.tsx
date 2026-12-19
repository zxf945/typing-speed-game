import RestartButton from './components/RestartButton'
import useWords from './hooks/userWords'
import { countErrors } from './utils/helpers'
import Result from './components/Result'
import PixelRabbit from './components/PixelRabbit'
import PixelChick from './components/PixelChick'
import PixelFox from './components/PixelFox'
import PixelTurtle from './components/PixelTurtle'
import PixelBee from './components/PixelBee'
import PixelCarrot from './components/PixelCarrot'
import UserInputMask from './components/UserInputMask'
import PixelIcon from './components/PixelIcon'
import ProgressBar from './components/ProgressBar'
import PixelKeyboard from './components/PixelKeyboard'

import Words from './components/Words'
import ModeSwitchButton from './components/ModeSwitchButton'
import useCountTimer from './hooks/useCountTimer'
import useTyping from './hooks/useTyping'
import { memo, useCallback, useEffect } from 'react'
import { Toaster, toast } from 'react-hot-toast'

const NUMBER_OF_WORDS = 10
const NUMBER_OF_TIMER = 120

const App = () => {
  const { words, updateWords } = useWords(NUMBER_OF_WORDS)
  const { leftTime, resetTimer, clearTimer } = useCountTimer(NUMBER_OF_TIMER)
  const { typed, isEnableTyping, clearTyped, totalTyped, keystrokeCount } =
    useTyping()

  const errors = countErrors(typed, words)
  const typedCount = Math.max(0, totalTyped)
  const isDangerTime = leftTime <= 10

  useEffect(() => {
    if (typed.length === words.length) {
      clearTyped()
      updateWords()
    }
  }, [words.length, clearTyped, updateWords, typed.length])

  const handleRestart = useCallback(() => {
    resetTimer()
    clearTyped()
    updateWords()
    isEnableTyping(true)
  }, [resetTimer, clearTyped, updateWords, isEnableTyping])

  useEffect(() => {
    if (leftTime === 0) {
      isEnableTyping(false)
      toast('game over')
      clearTimer()
    }
  }, [isEnableTyping, leftTime, clearTimer])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (leftTime !== 0) return
      if (event.key !== 'Escape') return
      event.preventDefault()
      handleRestart()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [leftTime, handleRestart])

  return (
    <div className="app">
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 5000,
          style: {
            background: 'var(--ink)',
            color: 'var(--paper)',
            fontFamily: 'var(--font-pixel)',
            fontSize: 'var(--fs-small)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            borderRadius: 0,
            border: '2px solid var(--ink)',
            boxShadow: '4px 4px 0 0 var(--shadow)',
          },
        }}
      />

      <main className="cabinet">
        <header className="cabinet__bar">
          <span className="cabinet__title">── Type Runner ──</span>
          <ModeSwitchButton />
        </header>

        <div className="cabinet__body">
          <div className="hud">
            <div className="hud__cell">
              <PixelIcon name="clock" />
              <span className="hud__label">time</span>
              <span className={`hud__value ${isDangerTime ? 'is-danger' : ''}`}>
                {leftTime}
                <span className="hud__suffix">s</span>
              </span>
            </div>

            <div className="hud__cell hud__cell--grow">
              <ProgressBar ratio={leftTime / NUMBER_OF_TIMER} />
              <span className="hud__label">round progress</span>
            </div>
          </div>

          <section className="typeboard" aria-label="typing area">
            <div className="typeboard__top">
              <div className="typeboard__mascot" aria-hidden="true">
                <div className="typeboard__mascot-pair">
                  <PixelRabbit
                    className="sprite"
                    typingPulse={keystrokeCount}
                    size={4}
                  />
                  <PixelChick className="sprite sprite--chick" size={4} />
                  <PixelFox className="sprite sprite--fox" size={4} />
                  <PixelTurtle
                    className="sprite sprite--turtle"
                    typingPulse={keystrokeCount}
                    size={4}
                  />
                  <PixelBee
                    className="sprite sprite--bee"
                    typingPulse={keystrokeCount}
                    size={4}
                  />
                  <PixelCarrot className="sprite sprite--carrot" size={4} />
                </div>
                <span className="typeboard__bubble">type fast...</span>
              </div>
              <span className="typeboard__meta">10 words / round</span>
            </div>

            <div className="typeboard__screen">
              <div className="typeboard__stack">
                <Words words={words} />
                <UserInputMask
                  className="typeboard__text typeboard__mask"
                  value={typed}
                  expected={words}
                />
              </div>
            </div>

            <p className="typeboard__foot">
              {leftTime === 0
                ? 'press esc to restart'
                : 'letters · space · backspace'}
            </p>
          </section>

          <div className="actions">
            <RestartButton onRestart={handleRestart} />
            <Result errors={errors} typed={typedCount} />
          </div>
        </div>

        <span className="sr-only" role="status">
          {leftTime === 0
            ? 'round over — press esc or restart to play again'
            : ''}
        </span>
      </main>

      <PixelKeyboard />
    </div>
  )
}
export default memo(App)
