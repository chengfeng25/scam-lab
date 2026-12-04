# Scam Lab V2.1｜防詐風險體驗平台

本版以 V2.0 為基礎，取消正式測驗、分數、排名與強制訂正。保留 8 個主要頁面，另保留 quiz.html 作為舊網址相容提示。

- 首頁 index.html：新增官方統計摘要。
- statistics.html：2025 年與 2026 年 1–8 月平均每月受理及財損比較、2025 年各類詐欺財損占比、其他危害及官方來源。固定資料快照，不是即時 API；更新時須同步修改首頁與統計頁的數值、日期和來源。
- challenge.html：五個隨機情境，預設不限時，60 秒模式可選；每次選擇直接顯示建議及解析，同頁繼續，無分數。
- simulation.html：六組情境，答錯仍可繼續，不必重試。
- cases.html：案例答題同頁顯示解析，保留原始資料來源。
- knowledge.html：防詐知識搜尋與分類。
- results.html：體驗紀錄、完成數與清除本機資料。沿用舊版儲存鍵，舊正式測驗紀錄不再顯示，可一併清除。
- resources.html：官方求助方式。

## 更新原 GitHub Pages
1. 備份舊版。下載並解壓縮新版 ZIP。
2. 上傳解壓後的內容至原本 Repository 的網站根目錄；同名檔案取代，新增 statistics.html。不要多包一層資料夾。
3. Commit changes / Push origin，確認 Actions 部署成功，再開啟原網址並強制重新整理。
4. 舊版 js/quiz.js、js/data/quiz-data.js 不再載入，可手動刪除；quiz.html 必須由新版相容提示覆蓋，不必刪除。
5. 以手機實際驗收互動與跨頁紀錄。

## 維護
js/common.js 管理同頁回饋；js/challenge.js 與 js/simulation.js 管理體驗流程；js/results.js 管理紀錄；js/data/ 維護情境與案例；css/components.css 維護數據卡片與回饋樣式。
