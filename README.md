# 防詐實驗室 Scam Lab V2.5
Realistic Scenarios & Critical Thinking｜繁體中文｜大學期末專題，非政府官方網站。

本版以檔案庫內 V2.4.1-dialogue-full.zip 為基準，逐檔比對 V2.4.zip + V2.4.1-dialogue-update.zip 結果完全相同。保留八個頁面、quiz.html 相容入口、本地 Bootstrap 與 SVG、既有六件案例及歷史統計。未改變 Repository 或網址，未實際推送 GitHub。

## 本機預覽
解壓完整 ZIP 到資料夾；在資料夾內執行 `python -m http.server 8000`，以瀏覽器開啟 `http://localhost:8000/`。也可開啟 index.html，但 file:// 的跨頁儲存行為依瀏覽器而異。

## 原 GitHub Pages 更新
1. 開啟 https://github.com/chengfeng25/scam-lab ，Code → Download ZIP 備份現行 main；不要清除瀏覽器資料。
2. 若線上版本確定等同 V2.4.1 整合基準，解壓 V2.5-update.zip；若不確定且未自行修改，使用完整 V2.5.zip。若自行修改過，先比對差異，不要盲目覆蓋。
3. 推薦 GitHub Desktop：Clone 現有 repository，將 ZIP 解壓後的檔案、css、js 依原路徑複製到根目錄，取代同名檔案。不要把外層 ZIP 或整個 V2.5 資料夾上傳到根目錄。確認 index.html 位於原根層。
4. 在 GitHub Desktop 查看 Changes，Commit to main → Push origin。若使用網頁 Add file → Upload files，可拖入解壓後內容；確認子資料夾位置與 UPDATE-MANIFEST.md 一致，盡量在同一提交完成。
5. Settings → Pages 保持原設定，Actions 檢查部署成功。開啟 https://chengfeng25.github.io/scam-lab/ ，確認頁首 V2.5；Ctrl+F5 或無痕視窗測試樣式（無痕僅測新紀錄）。
6. 確認快速體驗、情境、五時間單位、固定單價、相關案例、手機導覽及舊紀錄。出錯可 revert 此次 commit 或還原備份。

## 維護入口
- js/data/challenge-data.js：30 題及舊版快照；js/data/simulation-data.js：9 組故事、27 階段及舊版快照。
- js/education.js：多樣抽題、穩定選項排列、三層解析；js/challenge.js、js/simulation.js：既有控制器修改。
- css/v25.css：獨立新增的虛構資訊卡、解析及焦點樣式；延續原 Design System。
- js/data/knowledge-data.js：六分類延伸；案例、統計與固定單價原檔保留，歷史數字不冒充即時數字。
- js/storage.js 未改動，鍵 `scamLab.v2.learning`、version:2 不變。新體驗增加 contentVersion:25 與選項 ID 記錄；舊進行中體驗使用原快照，完成後可重新探索新版故事。只在本站保存非敏感探索紀錄，不傳送。

測試環境無法直連 GitHub 或 HTTP 瀏覽網站，故實際部署、Safari 真機及五位使用者測試未執行。詳見 TEST-REPORT.md、EDUCATION-REVIEW.md。禁止把探索紀錄當能力分數。
