import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const user = userEvent.setup({ delay: null })

function getDisplay() {
  return screen.getByTestId('display')
}

describe('計算機 - 顯示區域', () => {
  it('Given 初始狀態 Then 顯示區顯示 0', () => {
    render(<App />)
    expect(getDisplay()).toHaveTextContent('0')
  })
})

describe('計算機 - 數字輸入與顯示', () => {
  it('Given 初始狀態 When 按下數字 5 Then 顯示區顯示 5', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '5' }))
    expect(getDisplay()).toHaveTextContent('5')
  })

  it('Given 已顯示 1 When 按下數字 2 Then 顯示區顯示 12', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    expect(getDisplay()).toHaveTextContent('12')
  })

  it('Given 初始狀態 When 依序按下 7 8 9 Then 顯示區顯示 789', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '7' }))
    await user.click(screen.getByRole('button', { name: '8' }))
    await user.click(screen.getByRole('button', { name: '9' }))
    expect(getDisplay()).toHaveTextContent('789')
  })

  it('Given 初始狀態 When 按下數字 0 Then 顯示區顯示 0', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '0' }))
    expect(getDisplay()).toHaveTextContent('0')
  })
})

describe('計算機 - 清除按鈕', () => {
  it('Given 已輸入 123 When 按下 C Then 顯示區顯示 0', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: 'C' }))
    expect(getDisplay()).toHaveTextContent('0')
  })

  it('Given 已計算出結果 15 When 按下 C Then 顯示區顯示 0', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '0' }))
    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('15')
    await user.click(screen.getByRole('button', { name: 'C' }))
    expect(getDisplay()).toHaveTextContent('0')
  })
})

describe('計算機 - 加法', () => {
  it('Given 輸入 3+2 When 按下等於 Then 顯示區顯示 5', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('5')
  })

  it('Given 輸入 10+5 When 按下等於 Then 顯示區顯示 15', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '0' }))
    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('15')
  })
})

describe('計算機 - 減法', () => {
  it('Given 輸入 9−4 When 按下等於 Then 顯示區顯示 5', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '9' }))
    await user.click(screen.getByRole('button', { name: '−' }))
    await user.click(screen.getByRole('button', { name: '4' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('5')
  })
})

describe('計算機 - 乘法', () => {
  it('Given 輸入 6×7 When 按下等於 Then 顯示區顯示 42', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '6' }))
    await user.click(screen.getByRole('button', { name: '×' }))
    await user.click(screen.getByRole('button', { name: '7' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('42')
  })
})

describe('計算機 - 除法', () => {
  it('Given 輸入 8÷2 When 按下等於 Then 顯示區顯示 4', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '8' }))
    await user.click(screen.getByRole('button', { name: '÷' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('4')
  })
})

describe('計算機 - 除法（除不盡）', () => {
  it('Given 輸入 10÷3 When 按下等於 Then 顯示區顯示四捨五入至小數第三位 3.333', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '0' }))
    await user.click(screen.getByRole('button', { name: '÷' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('3.333')
  })

  it('Given 輸入 1÷3 When 按下等於 Then 顯示區顯示 0.333', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '÷' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('0.333')
  })

  it('Given 輸入 5÷2 When 按下等於 Then 顯示區顯示 2.5（尾端多餘 0 已去除）', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: '÷' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('2.5')
  })

  it('Given 輸入 7÷6 When 按下等於 Then 顯示區顯示四捨五入後 1.167', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '7' }))
    await user.click(screen.getByRole('button', { name: '÷' }))
    await user.click(screen.getByRole('button', { name: '6' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('1.167')
  })
})

describe('計算機 - 等於按鈕與連續運算', () => {
  it('Given 計算完 5+3=8 When 再按 ×2= Then 顯示區顯示 16', async () => {
    render(<App />)
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('8')
    await user.click(screen.getByRole('button', { name: '×' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '=' }))
    expect(getDisplay()).toHaveTextContent('16')
  })
})
