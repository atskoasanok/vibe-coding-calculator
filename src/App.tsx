import { useState, useCallback } from 'react'
import './App.css'

type Operator = '+' | '-' | '×' | '÷' | null

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operator, setOperator] = useState<Operator>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  // 處理顯示結果格式（特別針對除不盡的狀況做四捨五入，保留最多 8 位小數，且去除多餘 0）
  const formatResult = (result: number): string => {
    if (!isFinite(result)) return '錯誤'
    // 如果是整數直接顯示，否則四捨五入8位小數
    if (Number.isInteger(result)) return result.toString()
    // toFixed(8) 得到固定 8 位，但要去掉多餘的 0
    let rounded = result.toFixed(3)
    // 移除尾端多餘的 0
    rounded = rounded.replace(/\.?0+$/, '')
    return rounded
  }

  const inputDigit = useCallback((digit: string) => {
    setDisplay((prev) => {
      if (waitingForOperand) return digit
      if (prev === '0' && digit !== '.') return digit
      return prev + digit
    })
    setWaitingForOperand(false)
  }, [waitingForOperand])

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
      return
    }
    setDisplay((prev) => (prev.includes('.') ? prev : prev + '.'))
  }, [waitingForOperand])

  const clear = useCallback(() => {
    setDisplay('0')
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(false)
  }, [])

  const performCalculation = useCallback(() => {
    if (previousValue === null || operator === null) return

    const current = parseFloat(display)
    let result: number

    switch (operator) {
      case '+':
        result = previousValue + current
        break
      case '-':
        result = previousValue - current
        break
      case '×':
        result = previousValue * current
        break
      case '÷':
        result = current === 0 ? 0 : previousValue / current
        break
      default:
        return
    }

    setDisplay(formatResult(result))
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(true)
  // 加入 formatResult
  }, [display, operator, previousValue])

  const handleOperator = useCallback((nextOperator: Operator) => {
    const current = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(current)
    } else if (operator !== null) {
      let result =
        operator === '+'
          ? previousValue + current
          : operator === '-'
            ? previousValue - current
            : operator === '×'
              ? previousValue * current
              : current === 0
                ? previousValue
                : previousValue / current
      setDisplay(formatResult(result))
      setPreviousValue(result)
    }

    setWaitingForOperand(true)
    setOperator(nextOperator)
  }, [display, operator, previousValue])

  return (
    <div className="calculator">
      <div className="display" aria-live="polite" data-testid="display">
        {display}
      </div>

      <div className="buttons">
        <button type="button" className="btn btn-clear" onClick={clear}>
          C
        </button>
        <button type="button" className="btn btn-operator" onClick={() => handleOperator('÷')}>
          ÷
        </button>
        <button type="button" className="btn btn-operator" onClick={() => handleOperator('×')}>
          ×
        </button>
        <button type="button" className="btn btn-operator" onClick={() => handleOperator('-')}>
          −
        </button>

        <button type="button" className="btn btn-number" onClick={() => inputDigit('7')}>
          7
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('8')}>
          8
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('9')}>
          9
        </button>
        <button type="button" className="btn btn-operator" onClick={() => handleOperator('+')}>
          +
        </button>

        <button type="button" className="btn btn-number" onClick={() => inputDigit('4')}>
          4
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('5')}>
          5
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('6')}>
          6
        </button>
        <button
          type="button"
          className="btn btn-equals"
          onClick={performCalculation}
        >
          =
        </button>

        <button type="button" className="btn btn-number" onClick={() => inputDigit('1')}>
          1
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('2')}>
          2
        </button>
        <button type="button" className="btn btn-number" onClick={() => inputDigit('3')}>
          3
        </button>

        <button type="button" className="btn btn-number btn-zero" onClick={() => inputDigit('0')}>
          0
        </button>
        <button type="button" className="btn btn-number" onClick={inputDecimal}>
          .
        </button>
      </div>
    </div>
  )
}

export default App
