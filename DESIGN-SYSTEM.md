# Scam Lab V2.4 設計系統
延續 Bootstrap 5，載入順序為 style.css、components.css、animations.css、v23.css、v24.css。新版集中在 css/v24.css，避免破壞原始元件。
- 主色 #0B1426、次色 #172D40、科技綠 #72E7B4、背景 #F4F7FA、警示 #F87171。
- 正文 1rem、行高 1.75、標題 clamp 流體尺寸、數字等寬。
- 間距 --scam-space、圓角 --scam-radius、陰影 --scam-shadow、動畫 --scam-motion、觸控 --scam-touch。
- 首頁雙入口以明暗兩種視覺區分；案例精選採編輯式無外框版面；聊天採對話泡泡；警訊以文字及清單顯示。
- 五個比較圖示為原創 SVG，僅作輔助。保留 reduced-motion 規則及鍵盤焦點。
