import { accuracyPercent } from '../utils/helpers'

const Result: React.FC<{
  className?: string
  errors: number
  typed: number
}> = ({ className, errors, typed }) => {
  return (
    <ul className={`result ${className ?? ''}`} aria-label="round results">
      <li className="result__item">
        <span className="result__label">Acc</span>
        <span className="result__value is-ok">
          {accuracyPercent(typed - errors, typed)}
        </span>
      </li>
      <li className="result__item">
        <span className="result__label">Err</span>
        <span className="result__value is-err">{errors}</span>
      </li>
      <li className="result__item">
        <span className="result__label">Typed</span>
        <span className="result__value">{typed}</span>
      </li>
      <li className="result__item">
        <span className="result__label">Score</span>
        <span className="result__value is-gold">
          {Math.max(0, typed - errors * 2)}
        </span>
      </li>
    </ul>
  )
}

export default Result
