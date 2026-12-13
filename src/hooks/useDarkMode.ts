import { useEffect, useState } from 'react'
const matchDark = '(prefers-color-scheme: dark)'

const useDarkMode = (): [
  boolean,
  React.Dispatch<React.SetStateAction<boolean>>,
] => {
  const [isDark, setIsDark] = useState<boolean>(
    window.matchMedia(matchDark).matches,
  )
  useEffect(() => {
    const media = window.matchMedia(matchDark)
    const handler = () => setIsDark(media.matches)
    media.addEventListener('change', handler)
    // 下一次组件挂载，才执行
    return () => media.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    // 像素主题：night 类绑定另一套语义色板，色阶本身不变
    document.documentElement.classList.toggle('night', isDark)
  }, [isDark])
  return [isDark, setIsDark]
}
export default useDarkMode
