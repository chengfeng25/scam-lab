# 防詐實驗室 Scam Lab V2.6
Visual Storytelling & Learning Reflection｜大學期末專題，非政府官方網站。

基準為檔案庫的 Scam-Lab-V2.5.zip；GitHub clone 因網路 DNS 限制未取得線上版本。保留 30 題、6 形式、9 故事、27 階段、既有六案例、知識與歷史統計資料。所有題庫及故事資料檔原封不動。未改變網址、未建立新 repository、未推送。

## 本機預覽
解壓完整 ZIP，在根目錄執行 `python -m http.server 8000`，用瀏覽器開啟 `http://localhost:8000/`；勿依賴 file:// 的跨頁 localStorage 行為。

## 更新原 GitHub Pages
1. 前往 https://github.com/chengfeng25/scam-lab ，Code → Download ZIP，先備份現行分支。
2. 若線上原始碼確定等同 V2.5 完整 ZIP，使用 V2.6-update.zip。若自行修改過，先逐檔比對；勿直接覆蓋未確認的修改。
3. 解壓更新 ZIP。建議 GitHub Desktop：Clone 原 repository，把解壓後內容依相同路徑合併複製到 repository 根目錄，取代同名檔案。網頁版可 Add file → Upload files，拖入解壓後檔案與資料夾，注意保留 css、js、assets 路徑。
4. 不要上傳 ZIP 本身或多一層 V2.6 資料夾；index.html 必須仍在原根目錄。確認 Changes 後 commit 並 push 到原部署分支。
5. Settings → Pages 保持原設定，Actions 確認部署成功；開啟 https://chengfeng25.github.io/scam-lab/ 檢查頁首 V2.6。重新整理或無痕測試新資料；不清除正常使用的瀏覽器紀錄。
6. 用原瀏覽器檢查舊紀錄、快速體驗及故事回顧、手機導覽與固定單價；若出錯 revert 本次 commit 或使用備份回復。

## 主要維護檔
- `js/review.js`：角色映射、快照、結果篩選、回顧本。
- `js/challenge.js`、`js/simulation.js`、`js/results.js`：既有控制器新增回顧；`js/storage.js`：向下相容。
- `css/v26.css`、`assets/illustrations/`：新增視覺素材與響應式樣式。
- `TEST-REPORT.md`：實測與限制；`UPDATE-MANIFEST.md`：精確更新清單。
- `MASCOT-DESIGN-GUIDE.md`、`ASSET-GUIDE.md`、`LEARNING-REVIEW-GUIDE.md`、`STORAGE-MIGRATION-GUIDE.md`：新維護文件。

本網站教育用途、不計分、不排名、不收集個資。未驗證實際 GitHub Pages、Safari/iPhone 真機與真人教育成效。
