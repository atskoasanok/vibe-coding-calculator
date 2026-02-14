# 本專案測試案例建立規則

本文件規範 vibe-coding-calculator 專案的測試撰寫方式，供 AI 與開發者遵循。

---

## 一、測試技術選型

- **測試框架**：使用 **Vitest**
- **元件／互動測試**：使用 **React Testing Library**（`@testing-library/react`）
- 必要時可搭配 `@testing-library/user-event` 模擬使用者操作

---

## 二、測試層級策略

- **以整合測試為主**：優先撰寫整合測試，驗證「從使用者操作到畫面與結果」的完整流程是否正確。
- **單元測試為輔**：針對複雜或易出錯的純邏輯（例如計算、格式化）可補上單元測試。
- **目標**：確保核心功能正常運作，且符合需求規格（顯示、數字輸入、四則運算、等於、清除等）。

---

## 三、測試案例撰寫風格：Given-When-Then

每個測試案例的註解或結構應能對應到下列三步驟：

| 階段 | 說明 | 範例（計算機） |
|------|------|----------------|
| **Given** | 前置狀態或情境 | 計算機已顯示 "0"，或已輸入 "12" 且按下 "+" |
| **When** | 使用者執行的操作 | 按下 "3"、按下 "="、按下 "C" |
| **Then** | 預期結果（畫面或行為） | 顯示區顯示 "15"、顯示被清成 "0" |

撰寫時可在 `it(...)` 描述或註解中點出 Given-When-Then，例如：

```ts
// Given 顯示為 0, When 按下 5, Then 顯示 5
it('按下數字 5 後，顯示區應顯示 5', () => { ... })
```

---

## 四、測試案例撰寫方式：describe / it / expect

- 使用 **describe** 群組情境或功能（例如：「顯示與數字輸入」「加法」「清除」）。
- 使用 **it** 描述單一情境的預期行為（一句話、可對應一組 Given-When-Then）。
- 使用 **expect** 做斷言，搭配 React Testing Library 的查詢（如 `getByRole`, `getByText`）與 `userEvent`。

範例結構：

```ts
describe('計算機 - 數字輸入與顯示', () => {
  it('Given 初始狀態 When 按下數字 5 Then 顯示區顯示 5', () => {
    // render, 找到按鈕並點擊, expect 顯示內容
  })
})

describe('計算機 - 加法', () => {
  it('Given 輸入 3+2 When 按下等於 Then 顯示 5', () => {
    // ...
  })
})
```

---

## 五、核心功能與需求規格對應

撰寫測試時應涵蓋以下需求，並以整合測試為主驗證：

1. **顯示區域**：能正確顯示當前數字或計算結果。
2. **數字按鈕 (0–9)**：點擊後顯示區更新為對應數字或接在現有數字後。
3. **運算符按鈕（加、減、乘、除）**：可選擇運算符並與後續輸入組成運算式。
4. **等於按鈕**：依當前運算與輸入執行計算，並在顯示區顯示結果。
5. **清除按鈕**：重置計算器（顯示歸零、狀態重置）。

可依上述五點規劃 `describe` 區塊，再於各區塊內用 Given-When-Then 的 `it` 撰寫案例。

---

## 六、範例程式碼風格

```ts
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('計算機 - 顯示與數字輸入', () => {
  it('Given 初始狀態 When 按下數字 7 Then 顯示區顯示 7', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: '7' }))
    expect(screen.getByRole('status')).toHaveTextContent('7')
  })
})

describe('計算機 - 清除', () => {
  it('Given 已輸入 123 When 按下 C Then 顯示區顯示 0', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: '1' }))
    await userEvent.click(screen.getByRole('button', { name: '2' }))
    await userEvent.click(screen.getByRole('button', { name: '3' }))
    await userEvent.click(screen.getByRole('button', { name: 'C' }))
    expect(screen.getByRole('status')).toHaveTextContent('0')
  })
})
```

（若顯示區未使用 `role="status"`，可改用 `aria-live` 對應的查詢或 `getByText` 等，此處僅示範風格。）

---

## 七、檢查清單（撰寫或審查測試時）

- [ ] 使用 Vitest（`describe` / `it` / `expect`）。
- [ ] 使用 React Testing Library 進行渲染與查詢。
- [ ] 每個 `it` 可對應一組 Given-When-Then。
- [ ] 以整合測試為主，必要時補單元測試。
- [ ] 涵蓋：顯示、0–9 輸入、四則運算、等於、清除等核心需求。
