# 防詐實驗室 Scam Lab V2.2

V2.1 的視覺與互動升級版。保留八個主要頁面、正式測驗移除、同頁解析、原有官方統計與本機體驗紀錄；quiz.html 仍為舊網址相容頁。

## 更新 GitHub Pages
1. 備份原 Repository。若已完整部署 V2.1，可使用 V2.2 更新包；否則使用完整 ZIP。
2. 解壓縮 ZIP，將裡面的檔案及資料夾上傳到原本 Repository 根目錄（不要把外層 ZIP 或外層資料夾直接上傳）。相同檔案取代即可。建議以 GitHub Desktop 一次提交所有變更，避免分批上傳時暫時缺少資源。
3. Commit 並 Push 到原本 Pages 分支；Actions 部署成功後，重新整理原網站。原本網址不變。
4. 確認首頁顯示 V2.2、插圖正常、數據動畫與同頁回饋正常。若分批上傳，先新增 assets/images、css/animations.css、js/animations.js，再更新其他 JS 與 HTML。

## 改版內容
- 首頁手機與盾牌向量插圖、有限次數雷達掃描、統計數字動畫、功能卡片圖示。
- 各頁標題插圖、知識與案例類型圖示、虛構情境聊天頭像、訊息淡入、同頁解析動畫。
- 統計長條圖動畫、財損占比圓環圖及各危害圖示；數值、期間及來源沿用 V2.1，不是假即時數據。
- 體驗紀錄進度及空白狀態插圖，沒有分數或排名。
- 手機按鈕回饋、滾動進場、導覽列陰影、減少動態效果偏好支援。
- 原創本地 SVG 素材，不需外部圖床、API 或額外 JS 函式庫。

## 維護
- css/animations.css：視覺樣式與動畫；js/animations.js：觀察進場及數字動畫。
- assets/images/：22 張可編輯 SVG 圖示、頭像與插圖。
- js/data/：原有題目、知識及案例資料（本次未修改）。
- js/storage.js：原有 localStorage 邏輯（本次未修改）。
- 統計資料仍位於 index.html 和 statistics.html；更新時同步數值、data-counter、圖表、期間與來源。
- 本機開啟 index.html 可查看基本畫面；跨頁儲存應在實際 GitHub Pages 網址驗證。

測試限制詳見 TEST-REPORT.md。
