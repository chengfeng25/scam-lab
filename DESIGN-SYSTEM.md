# Scam Lab V2.4 設計系統
延續 Bootstrap 5，載入順序為 style.css、components.css、animations.css、v23.css、v24.css。新版集中在 css/v24.css，避免破壞原始元件。
- 主色 #0B1426、次色 #172D40、科技綠 #72E7B4、背景 #F4F7FA、警示 #F87171。
- 正文 1rem、行高 1.75、標題 clamp 流體尺寸、數字等寬。
- 間距 --scam-space、圓角 --scam-radius、陰影 --scam-shadow、動畫 --scam-motion、觸控 --scam-touch。
- 首頁雙入口以明暗兩種視覺區分；案例精選採編輯式無外框版面；聊天採對話泡泡；警訊以文字及清單顯示。
- 五個比較圖示為原創 SVG，僅作輔助。保留 reduced-motion 規則及鍵盤焦點。

## V2.5 擴充
快速體驗與情境頁最後載入 css/v25.css，使用原品牌色；資訊比較雙欄在575px以下改單欄，虛構通知以 HTML/CSS 資訊卡呈現，不冒用品牌，不新增 SVG，既有 SVG 完整保留。三層解析用文字標籤而非單靠顏色；按鈕保留至少44px，選項換行、焦點框及 reduced-motion。所有圖片有文字替代或純裝飾空 alt。

## V2.6 延伸
角色/場景共用 `Review` 元件；風險狀態以文字及色彩雙重識別（安全深綠、需查證琥珀、風險深紅）。角色 74–104px，場景手機限制高度，無外部素材。`css/v26.css` 使用 200–230ms 輕量轉場及 reduced-motion。詳細卡片使用原生 details/summary 與 aria-expanded。
