# Scam Lab V2.5 測試與驗收

## 基準與限制
- 檔案庫 V2.4.1 完整 ZIP 與 V2.4 + V2.4.1 更新包逐檔相同；GitHub 公開頁面可查閱，但執行容器無法解析 github.com，故未直接 clone 或推送。
- Chromium/Playwright 實際執行 DOM、CSS、JS、按鈕與 SVG。環境封鎖本機 HTTP 導航，採原始 HTML/CSS/JS/SVG 內嵌測試替身（僅測試用，模擬 URL 與 localStorage、圖片轉 data URI；交付檔案仍採相對路徑）。這不是 GitHub Pages 或真實跨頁導航測試。
- 首輪圖片檢查因 lazy loading 未完成產生假陰性；獨立重測強制等待圖片 decode，64 組均通過。最後微調摘要與知識搜尋後重新測試，互動項目重測通過；完整第二輪因環境執行逾時未結束，尺寸結果引用獨立測試，統計引用首輪。
- 尚未驗證：真實 GitHub Pages、Safari/iOS、實體手機、實際瀏覽器跨頁持久化、全部導覽點擊、鍵盤完整走查、讀屏器、真實60秒等待（以調整 deadline 驗證）、所有27^9組完整選擇組合（每階段逐一觸發，流程共用下一階段）、五位使用者回饋、原案例及統計來源逐一重新核實。
- 無獨立內容審查者；故事部分共享快速題庫的選項與解析，尚待優化。

## 實際測試結果
| 測試 | 結果 |
|---|---|
| 頁面 index | 通過 |
| 頁面 challenge | 通過 |
| 頁面 simulation | 通過 |
| 頁面 statistics | 通過 |
| 頁面 knowledge | 通過 |
| 頁面 cases | 通過 |
| 頁面 results | 通過 |
| 頁面 resources | 通過 |
| 頁面 quiz | 通過 |
| 30題與五題多樣抽樣 | 通過 |
| 題庫選項 ID 唯一與解析完整 | 通過 |
| 快速體驗解析 1 | 通過 |
| 快速體驗解析 2 | 通過 |
| 快速體驗解析 3 | 通過 |
| 快速體驗解析 4 | 通過 |
| 快速體驗解析 5 | 通過 |
| 五題完成與紀錄 | 通過 |
| 超時可繼續 | 通過 |
| 超時解析 | 通過 |
| 30題90個選項皆實際觸發解析 | 通過 |
| 舊快速題庫快照與紀錄 | 通過 |
| 舊故事可從第2階段繼續 | 通過 |
| 舊故事完成 | 通過 |
| 故事 parcel：3階段9選項及摘要 | 通過 |
| 故事 shop：3階段9選項及摘要 | 通過 |
| 故事 invest：3階段9選項及摘要 | 通過 |
| 故事 friend：3階段9選項及摘要 | 通過 |
| 故事 family：3階段9選項及摘要 | 通過 |
| 故事 account：3階段9選項及摘要 | 通過 |
| 故事 work：3階段9選項及摘要 | 通過 |
| 故事 game：3階段9選項及摘要 | 通過 |
| 故事 social：3階段9選項及摘要 | 通過 |
| 五固定單價、無價格輸入欄 | 通過 |
| 五個時間單位 | 通過 |
| 無 JS 例外 | 通過 |
| 320px index 無橫向溢出／圖片 | 通過 |
| 320px statistics 無橫向溢出／圖片 | 通過 |
| 320px challenge 無橫向溢出／圖片 | 通過 |
| 320px simulation 無橫向溢出／圖片 | 通過 |
| 320px knowledge 無橫向溢出／圖片 | 通過 |
| 320px cases 無橫向溢出／圖片 | 通過 |
| 320px results 無橫向溢出／圖片 | 通過 |
| 320px resources 無橫向溢出／圖片 | 通過 |
| 375px index 無橫向溢出／圖片 | 通過 |
| 375px statistics 無橫向溢出／圖片 | 通過 |
| 375px challenge 無橫向溢出／圖片 | 通過 |
| 375px simulation 無橫向溢出／圖片 | 通過 |
| 375px knowledge 無橫向溢出／圖片 | 通過 |
| 375px cases 無橫向溢出／圖片 | 通過 |
| 375px results 無橫向溢出／圖片 | 通過 |
| 375px resources 無橫向溢出／圖片 | 通過 |
| 390px index 無橫向溢出／圖片 | 通過 |
| 390px statistics 無橫向溢出／圖片 | 通過 |
| 390px challenge 無橫向溢出／圖片 | 通過 |
| 390px simulation 無橫向溢出／圖片 | 通過 |
| 390px knowledge 無橫向溢出／圖片 | 通過 |
| 390px cases 無橫向溢出／圖片 | 通過 |
| 390px results 無橫向溢出／圖片 | 通過 |
| 390px resources 無橫向溢出／圖片 | 通過 |
| 414px index 無橫向溢出／圖片 | 通過 |
| 414px statistics 無橫向溢出／圖片 | 通過 |
| 414px challenge 無橫向溢出／圖片 | 通過 |
| 414px simulation 無橫向溢出／圖片 | 通過 |
| 414px knowledge 無橫向溢出／圖片 | 通過 |
| 414px cases 無橫向溢出／圖片 | 通過 |
| 414px results 無橫向溢出／圖片 | 通過 |
| 414px resources 無橫向溢出／圖片 | 通過 |
| 768px index 無橫向溢出／圖片 | 通過 |
| 768px statistics 無橫向溢出／圖片 | 通過 |
| 768px challenge 無橫向溢出／圖片 | 通過 |
| 768px simulation 無橫向溢出／圖片 | 通過 |
| 768px knowledge 無橫向溢出／圖片 | 通過 |
| 768px cases 無橫向溢出／圖片 | 通過 |
| 768px results 無橫向溢出／圖片 | 通過 |
| 768px resources 無橫向溢出／圖片 | 通過 |
| 1024px index 無橫向溢出／圖片 | 通過 |
| 1024px statistics 無橫向溢出／圖片 | 通過 |
| 1024px challenge 無橫向溢出／圖片 | 通過 |
| 1024px simulation 無橫向溢出／圖片 | 通過 |
| 1024px knowledge 無橫向溢出／圖片 | 通過 |
| 1024px cases 無橫向溢出／圖片 | 通過 |
| 1024px results 無橫向溢出／圖片 | 通過 |
| 1024px resources 無橫向溢出／圖片 | 通過 |
| 1440px index 無橫向溢出／圖片 | 通過 |
| 1440px statistics 無橫向溢出／圖片 | 通過 |
| 1440px challenge 無橫向溢出／圖片 | 通過 |
| 1440px simulation 無橫向溢出／圖片 | 通過 |
| 1440px knowledge 無橫向溢出／圖片 | 通過 |
| 1440px cases 無橫向溢出／圖片 | 通過 |
| 1440px results 無橫向溢出／圖片 | 通過 |
| 1440px resources 無橫向溢出／圖片 | 通過 |
| 1920px index 無橫向溢出／圖片 | 通過 |
| 1920px statistics 無橫向溢出／圖片 | 通過 |
| 1920px challenge 無橫向溢出／圖片 | 通過 |
| 1920px simulation 無橫向溢出／圖片 | 通過 |
| 1920px knowledge 無橫向溢出／圖片 | 通過 |
| 1920px cases 無橫向溢出／圖片 | 通過 |
| 1920px results 無橫向溢出／圖片 | 通過 |
| 1920px resources 無橫向溢出／圖片 | 通過 |

JS 例外（首輪）：[]。

## 靜態資源
本地 HTML 靜態相對資源與導覽檢查：266 筆，缺失 0 筆。

截圖為 Chromium 真實渲染（測試替身），非 AI 生成；桌面1440px、手機390px。
