# 防詐實驗室 Scam Lab V2.3

沉浸式防詐體驗與互動數據教育平台｜大學期末專題｜繁體中文｜非政府官方網站。沿用 V2.2 完整版與兩個標籤修正包合併後的程式碼、Bootstrap 5、本地 SVG、八個主要頁面及既有學習紀錄。無後端、登入、計分、排行榜或研究報告頁。

## 本機預覽
解壓縮至一個資料夾，保留目錄。可用 Chrome / Edge 開啟 index.html；建議在該資料夾執行 `python -m http.server 8000`，瀏覽 `http://localhost:8000/`。file:// 跨頁儲存因瀏覽器而異。

## 更新原 GitHub Pages（不需新 Repository）
原網址：https://chengfeng25.github.io/scam-lab/ ，Repository：https://github.com/chengfeng25/scam-lab 。

1. 在 GitHub Code → Download ZIP 備份目前 main 分支。若目前已部署 V2.2.1（V2.2 加兩個修正包），建議選 V2.3-update.zip；不確定版本時使用完整包覆蓋。先將 ZIP 解壓縮，不要直接上傳 ZIP，也不要額外建立 V2.3 資料夾。
2. **推薦 GitHub Desktop**：Clone 原 Repository 至電腦，將解壓縮後的檔案複製到該 Repository 根目錄並取代同名檔案，確認 index.html 位於根層。Commit to main，Push origin。可一次提交，避免暫時不相容。
3. **網頁分批上傳法**（先備份；最好在同一個 commit 內完成）：第一批新增 `css/v23.css`、`js/data/statistics-data.js`、`js/data/simulation-feedback.js`、`js/data/case-timelines.js`、`js/statistics.js`、`js/home.js`；在原本的 css、js、js/data 資料夾各自上傳，不要放錯位置。第二批更新 js 內既有功能檔案；第三批更新根目錄九個 HTML。最後更新 README、CHANGELOG、TEST-REPORT 及 UPDATE-MANIFEST。第二、三批間可能暫時出現不一致，優先使用 GitHub Desktop 一次提交。舊 `choice-label-v223.css` 可保留，不需刪除。
4. Settings → Pages 保持原有發布來源；Actions 檢查部署成功，再開原網址確認 V2.3。若樣式未刷新，無痕視窗或重新整理；新版 CSS/JS 已使用 `?v=2.3`。
5. 確認首頁、手機底部導覽、情境解析、財損單位、自訂單價、案例、舊紀錄。若有問題，使用備份還原或 GitHub revert；勿清除瀏覽器資料以免遺失紀錄。

## 檔案架構
- `index.html`、`challenge.html`、`simulation.html`、`statistics.html`、`knowledge.html`、`cases.html`、`results.html`、`resources.html`：八個主要頁面。
- `quiz.html`：舊網址相容提示；無測驗。
- `css/bootstrap.min.css`、`js/bootstrap.bundle.min.js`：原始本地 Bootstrap。`LICENSE-bootstrap.txt`：授權。
- `css/style.css`、`css/components.css`、`css/animations.css`：原有樣式；`css/v23.css`：新增的統計、回饋標籤、底部導覽及響應式樣式。
- `js/common.js`：共用 DOM 工具、回饋、篩選、手機導覽；`js/storage.js`：原有本機儲存；`js/animations.js`：原有動畫。
- `js/{home,statistics,simulation,challenge,cases,knowledge,results}.js`：各頁功能。
- `js/data/`：原有知識、案例、情境、快速題庫，新增統計、情境分支、案例時間軸資料。使用共同 knowledge ID、案例 c1–c6、情境 ID 連結。
- `assets/images/`、`assets/icons/`：原有 22 張 SVG 插圖及品牌盾牌，均保留，無外部圖床。V2.3 未新增外部素材。

## 維護統計及案例
`js/data/statistics-data.js` 為單一統計資料來源。更新 165 統計時一併更新 period、start、end、months、cases、monthlyLoss（元）、source、updated；平均天數由起迄日期自動計算，當年度月平均及對照月平均保持同口徑。2026 年 1–8 月的資料為警政署 2026-09-03 公告，月平均財損 5,250,940,000 元，243 天；每日估算為月均×8÷243。不可當成即時財損。2025 年案件數與財損占比使用立法院 2026-07-01 研究資料表 3-1-2、3-1-3，不與 165 受理統計合併。其他類別占比為差額。若更新 shares、counts，請一起更新頁面上的年度標示（目前為 2025）及 source 日期，核對統計制度。物品單價是示例，可於 `js/statistics.js` 更新；不代表行情。

案例原始來源集中於 `cases-data.js`，階段事實集中於 `case-timelines.js`；不要將推測列入時間軸，也不要自行補日期。情境選項順序維持舊版，分支陣列在 `simulation-feedback.js`；若修改順序必須同步分支資料，並考慮舊紀錄索引相容性。新的情境應使用新 ID。知識庫來源及相關案例 ID 於 `knowledge-data.js` 維護。

## 本機紀錄與隱私
沿用 `scamLab.v2.learning`、version:2。舊欄位 history、activeQuiz、simulations、challenge、challengeHistory 保留；完成情境可額外記錄 finishedAt，舊紀錄缺少此欄位仍可讀取。未改動 storage.js。清除紀錄前確認；本機紀錄不傳送，不能跨裝置同步。無儲存時可進行當頁體驗，換頁可能遺失。請勿輸入或保存個資。本站無真實付款介面、釣魚連結或會員登入。

## 測試與限制
詳見 TEST-REPORT.md。已用 Chromium 真實渲染及 Playwright 操作，因瀏覽器環境封鎖直接 HTTP、HTTPS、file:// 導航，測試以內嵌同份 HTML/CSS/JS/SVG、測試替身模擬網址及 localStorage 進行；不能等同真實 GitHub Pages 或 iPhone Safari 驗收。未推送或更改原 GitHub Repository。
