# Scam Lab V2.3 實際測試與驗收報告

## 環境與範圍

2026-12-06｜Chromium + Playwright（實際瀏覽器 DOM、CSS、JS 渲染及操作）。本機 HTTP server 由 curl 確認可存取（200），但 Chromium 對 localhost、127.0.0.1、file:// 及外部測試網址均回報 ERR_BLOCKED_BY_ADMINISTRATOR，因此採用 about:blank + set_content；將原有本地 CSS/JS/SVG 內嵌，測試替身提供 query、圖片路徑和 localStorage。程式包本身不包含測試替身。

實際執行 55 項測試，55 項通過；本次主頁面捕捉到的 JS pageerror：0。另執行 HTML 靜態相對路徑檢查 248 個引用（全部存在）及 Node --check 所有 JS。

## 執行結果

|測試|結果|
|---|---|
|320px index 渲染／圖片／寬度|PASS|
|320px challenge 渲染／圖片／寬度|PASS|
|320px simulation 渲染／圖片／寬度|PASS|
|320px statistics 渲染／圖片／寬度|PASS|
|320px knowledge 渲染／圖片／寬度|PASS|
|320px cases 渲染／圖片／寬度|PASS|
|320px results 渲染／圖片／寬度|PASS|
|320px resources 渲染／圖片／寬度|PASS|
|320px quiz 渲染／圖片／寬度|PASS|
|390px index 渲染／圖片／寬度|PASS|
|390px challenge 渲染／圖片／寬度|PASS|
|390px simulation 渲染／圖片／寬度|PASS|
|390px statistics 渲染／圖片／寬度|PASS|
|390px knowledge 渲染／圖片／寬度|PASS|
|390px cases 渲染／圖片／寬度|PASS|
|390px results 渲染／圖片／寬度|PASS|
|390px resources 渲染／圖片／寬度|PASS|
|390px quiz 渲染／圖片／寬度|PASS|
|768px index 渲染／圖片／寬度|PASS|
|768px challenge 渲染／圖片／寬度|PASS|
|768px simulation 渲染／圖片／寬度|PASS|
|768px statistics 渲染／圖片／寬度|PASS|
|768px knowledge 渲染／圖片／寬度|PASS|
|768px cases 渲染／圖片／寬度|PASS|
|768px results 渲染／圖片／寬度|PASS|
|768px resources 渲染／圖片／寬度|PASS|
|768px quiz 渲染／圖片／寬度|PASS|
|1024px index 渲染／圖片／寬度|PASS|
|1024px challenge 渲染／圖片／寬度|PASS|
|1024px simulation 渲染／圖片／寬度|PASS|
|1024px statistics 渲染／圖片／寬度|PASS|
|1024px knowledge 渲染／圖片／寬度|PASS|
|1024px cases 渲染／圖片／寬度|PASS|
|1024px results 渲染／圖片／寬度|PASS|
|1024px resources 渲染／圖片／寬度|PASS|
|1024px quiz 渲染／圖片／寬度|PASS|
|1440px index 渲染／圖片／寬度|PASS|
|1440px challenge 渲染／圖片／寬度|PASS|
|1440px simulation 渲染／圖片／寬度|PASS|
|1440px statistics 渲染／圖片／寬度|PASS|
|1440px knowledge 渲染／圖片／寬度|PASS|
|1440px cases 渲染／圖片／寬度|PASS|
|1440px results 渲染／圖片／寬度|PASS|
|1440px resources 渲染／圖片／寬度|PASS|
|1440px quiz 渲染／圖片／寬度|PASS|
|手機底部導覽選單及頁尾|PASS|
|六情境 × 三選項 × 兩步（36 次分支）|PASS|
|五情境抽取、超時、同頁解析、模擬跨頁紀錄|PASS|
|五時間換算、單價驗證、圖表點選與鍵盤|PASS|
|觸控模擬圖表|PASS|
|案例篩選、時間軸、警訊展開與回饋|PASS|
|知識庫搜尋、空白、展開|PASS|
|舊格式樣本與清除確認（模擬儲存）|PASS|
|localStorage 禁用備援|PASS|
|減少動態效果|PASS|

## 資料來源核對

警政署 2026-09-03 公告及立法院 2026-07-01 表 3-1-2、3-1-3 已核對；六則原始案例報導皆已讀取相關內容，保留原始來源。165、警政署、刑事局、金管會及中央銀行主連結已透過網頁工具核對；165 打詐儀錶板網址由 165 官方公告確認，但該儀錶板本身未能直接開啟。其他沿用的知識及資源外部連結未逐一驗證。

## 未驗證或限制

- 真實 HTTP/HTTPS 瀏覽器導航、GitHub Pages 線上部署與完整網路資源載入未驗證；實際跨頁 localStorage、快取更新和既有使用者真實資料遷移需於部署後確認（測試替身已驗證舊格式樣本）。
- iPhone Safari、Android 實機、Firefox、Edge 未驗證；觸控為 Chromium 模擬。未逐一操作全部內部超連結，僅檢查靜態資源路徑及部分互動。
- 減少動態效果模式已驗證；一般動畫、滑鼠懸停提示及真機橫向操作未全面逐項驗證。截圖為內嵌渲染的實際 Chromium 畫面，不是線上部署截圖。
- 未進行完整 WCAG 稽核或安全滲透測試。沒有加入未取得同口徑資料的月度趨勢圖。
- 未取得 GitHub Repository 完整遠端檔案快照；本次更新差異以從檔案庫復原的 V2.2 + 兩修正包為基準，遠端若有額外手動修改請先比對。
