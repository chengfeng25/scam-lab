# 防詐實驗室 Scam Lab V1.1

大學期末專題：網路詐騙與資訊安全。繁體中文，HTML / CSS / JavaScript，Bootstrap 5.3.6（本地檔案）。無後端、無付費 API、無追蹤或資料收集。外部官方資料連結需網路。

## 檔案架構

```text
scam-lab/
├── index.html              # 六大區塊、防詐資源、導航
├── css/
│   ├── bootstrap.min.css   # Bootstrap 5.3.6（MIT）
│   └── style.css          # 深藍綠色設計、響應式細節
├── js/
│   ├── bootstrap.bundle.min.js # Bootstrap 互動元件（MIT）
│   ├── data.js            # 知識庫、案例、模擬、12 題測驗、來源
│   └── app.js             # 渲染、即時解析、計分、重新挑戰
├── README.md              # 使用及部署說明
└── LICENSE-bootstrap.txt  # Bootstrap 授權
```

## 本機執行
1. 解壓縮 ZIP（保留 css、js 資料夾）。
2. 用 Chrome、Edge、Safari 或 Firefox 開啟 index.html。
3. 或使用 VS Code 開啟資料夾；安裝 Live Server 擴充功能後可預覽。也可在資料夾中執行 `python -m http.server 8000`，瀏覽 `http://localhost:8000/`。

## 免費部署：GitHub Pages
1. 建立 GitHub repository，例如 `scam-lab`（免費公開儲存庫可使用 Pages；未成年使用者請遵守服務年齡條件與家長/學校要求）。
2. 將 scam-lab 資料夾內的檔案及子資料夾上傳到儲存庫根目錄（index.html 必須在根目錄）。Commit 到 main。
3. 在 repository 的 Settings → Pages → Build and deployment 中，Source 選 Deploy from a branch，Branch 選 main、/(root)，按 Save。
4. 部署成功後，到 Settings → Pages 查看平台提供的網址。一般格式為 `https://你的帳號.github.io/scam-lab/`。
5. 開啟網址驗證手機導覽、案例來源、情境、測驗及資源連結。公開部署前不要放入姓名、學號、未公開資料或個資。

官方說明：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 修改資料
- `js/data.js`：`KNOWLEDGE`、`CASES`、`SIMULATIONS`、`QUESTIONS`、`SOURCES`。
- `answer` 為 0-based 索引，例如 0 代表第一個選項，1 代表第二個選項。修改題數時亦需同步更新 index.html 的題數文字、首頁統計與分母。
- `css/style.css`：`:root` 內主要配色；Bootstrap grid 控制響應式欄數。
- 防詐資源：在 index.html 的 resources 區塊修改求助資訊；參考資料由 js/data.js 的 SOURCES 產生。5,000 字報告獨立繳交，不納入網站。

## V1.1 功能
六大區塊、6 種詐騙知識、3 組政府公開案例摘要（其中一組為案件群分析）、4 個虛構情境、12 題單選測驗、即時回饋、計分、重玩、官方防詐資源。所有選擇都只儲存在頁面暫存記憶體，重新整理即歸零。案例不複製原文話術或仿冒頁面。本站非政府官方服務。

## 後續可改善
知識庫關鍵字搜尋、案例類型篩選、錯題複習模式、學習進度視覺化與使用者測試。新增內容前需核對官方來源。
