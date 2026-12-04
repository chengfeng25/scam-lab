# 防詐實驗室 Scam Lab V2.0

大學期末專題｜先體驗、再學習。HTML5、CSS3、JavaScript、Bootstrap 5.3.6；無後端、無會員、無付費 API。獨立 5,000 字報告未納入網站。

## 1. 快速執行

解壓縮後，保留所有資料夾與檔名。建議使用 VS Code Live Server 開啟 `index.html`，或在網站根目錄執行：

```bash
python -m http.server 8000
```

瀏覽 `http://localhost:8000/`。也可直接開啟 index.html 預覽；但各瀏覽器對 file:// 的 localStorage 行為不同，跨頁紀錄請以 HTTP 或 HTTPS 驗證。Bootstrap 隨網站提供，不需要 CDN。外部官方資料與新聞連結需要網路。

## 2. 更新既有 GitHub Pages（不需建立新專案）

既有網站：https://chengfeng25.github.io/scam-lab/

1. 先下載或備份原 repository（保留 V1.1）。
2. 解壓縮 `Scam-Lab-V2.0.zip`；ZIP 內直接是網站根目錄的檔案。
3. 登入 GitHub，開啟 `chengfeng25/scam-lab` 的原 repository，切換至目前 Pages 使用的分支（若為 main 就選 main）。
4. 於 Code 頁面選 Add file → Upload files；上傳解壓縮後的所有網站檔案及 css、js、assets 資料夾。勿只上傳 ZIP 或把整個專案多包一層資料夾。手機瀏覽器上傳多層資料夾較不方便，建議在電腦操作或用 GitHub Desktop。
5. 檢查 `index.html` 和其餘七頁位於原發布目錄的根層，css、js、assets 保持原有階層。確認變更，Commit changes（例如 `Upgrade Scam Lab to V2.0`）。
6. 原本 Pages 已正常運作，通常不需修改設定。到 Settings → Pages 核對原發布分支及目錄；若原設定為 main / (root)，維持即可。到 Actions 確認 Pages 部署成功。
7. 回原網址測試；如看到舊頁面可重新整理或使用無痕視窗。確認八頁與學習紀錄正常。V1.1 舊 `js/app.js`、`js/data.js` 已不再被新版引用，可保留或在備份後刪除。

GitHub 官方說明：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 3. 網站架構

```text
scam-lab/                         # 原 repository 發布目錄
├── index.html                    # 首頁、學習入口
├── challenge.html                # 60 秒快速挑戰
├── simulation.html               # 聊天式情境模擬
├── quiz.html                     # 正式測驗、錯題複習
├── knowledge.html                # 知識庫
├── cases.html                    # 案例解析
├── results.html                  # 學習成果、清除紀錄
├── resources.html                # 官方資源及求助
├── css/
│   ├── bootstrap.min.css         # V1.1 沿用，Bootstrap 5.3.6
│   ├── style.css                 # 品牌、版型、響應式
│   └── components.css            # 按鈕、卡片、聊天、回饋、進度
├── js/
│   ├── bootstrap.bundle.min.js   # V1.1 沿用，Bootstrap 互動
│   ├── common.js                 # 共用 DOM、篩選、按鈕、回饋
│   ├── storage.js                # localStorage 與儲存降級
│   ├── challenge.js              # 隨機抽題、計時、複習
│   ├── simulation.js             # 多步驟情境
│   ├── quiz.js                   # 首次作答、訂正、歷史
│   ├── knowledge.js              # 知識卡片
│   ├── cases.js                  # 案例挑戰及解析
│   ├── results.js                # 學習成果分析
│   └── data/
│       ├── knowledge-data.js
│       ├── cases-data.js
│       ├── simulation-data.js
│       ├── quiz-data.js
│       └── challenge-data.js
├── assets/icons/shield.svg        # 自製 SVG 標誌
├── README.md                     # 本文件
├── TEST-REPORT.md                 # 測試與未驗證事項
└── LICENSE-bootstrap.txt          # Bootstrap MIT 授權
```

## 4. 各頁操作

| 頁面 | 操作 |
|---|---|
| 首頁 | 點「開始防詐挑戰」，或從各功能卡片進入。 |
| 快速挑戰 | 選 60 秒或不限時模式；每次從 10 題抽 5 題、不重複。答完立即回饋，時間到仍可作答。結果可展開或重做錯題。 |
| 情境模擬 | 六種虛構情境，每組兩步。錯誤可重試目前步驟，正確後進入下一步。保留目前進度。 |
| 正式測驗 | 14 題四選一。答錯可重試或直接下一題。完成可查看結果、複習錯題或開始新測驗。 |
| 知識庫 | 搜尋及分類、展開防護方法、連至案例及情境。 |
| 案例 | 先判斷或直接閱讀。六件公開案件附日期、金額說明及來源；教學分析不是已證實的個人心理。 |
| 學習成果 | 最近成績、各類正確率、錯題訂正、歷次測驗與已完成情境；可清除本站紀錄。 |
| 防詐資源 | 官方查證入口、165、110 及疑似或已遭詐騙的應對方式。 |

## 5. V1.1 與 V2.0 差異

| 項目 | V1.1 | V2.0 |
|---|---|---|
| 網站 | 單頁六大區塊 | 八個獨立頁面 |
| 學習動線 | 資料展示為主 | 快速互動入口、延伸閱讀 |
| 知識 | 6 類 | 6 類，搜尋、分類、展開、交叉連結 |
| 案例 | 3 組摘要，含一組案件群 | 6 件公開案件、來源及案例挑戰 |
| 模擬 | 4 組單步選擇 | 6 組兩步聊天模擬 |
| 快速挑戰 | 無 | 10 題題庫，隨機 5 題、60 秒或不限時 |
| 正式測驗 | 12 題，重置全部 | 14 題，首次計分、單題重試、訂正 |
| 成果 | 本頁暫存 | 本機歷史、類別正確率、錯題 |
| 資料架構 | data.js、app.js | 5 個獨立資料檔及功能模組 |
| Bootstrap | 本地 5.3.6 | 沿用同版本及授權 |

V1.1 原始 6 類知識及 12 道題目已沿用並擴充。保留深藍及綠色品牌基礎；重寫頁面結構和互動狀態。原案例群資料不當作單一個案。

## 6. 計分與儲存設計

`scamLab.v2.learning` 為唯一儲存鍵。`activeQuiz` 保存索引、首次作答、當前選項及訂正；`history` 保存完成測驗；`simulations` 保存各情境；`challenge` 與 `challengeHistory` 保存快速挑戰。

- 正式成績＝首次答對題數 ÷ 總題數 × 100，顯示四捨五入整數。
- 首次作答只寫入一次；後續答對只設定 corrected。訂正不增加正式成績。
- 正式錯題複習只讀取該次測驗首次答錯的題目，包含曾訂正的錯題，方便再次練習。
- 確認重置只清除當次未完成測驗；學習成果頁確認清除才會刪除全站紀錄。
- 儲存被封鎖時提示使用者並降級為本頁暫存；不同裝置不會同步。避免同時在多個分頁作答（可能覆蓋紀錄）。
- 無資料分析或追蹤程式；無敏感個資欄位；外部來源點擊後遵循外站政策。
- 快速挑戰的重新訂正是本次即時練習，正式訂正進度僅統計正式測驗。

## 7. 維護方式

用 VS Code 開啟專案，修改後本機預覽再提交 GitHub。不要修改 Bootstrap 壓縮檔。

### 新增測驗題目

開啟 `js/data/quiz-data.js`，在 QUESTIONS 陣列加入物件。`id` 必須唯一、`answer` 從 0 開始（0 是第一個選項）、`knowledge` 對應既有知識 ID、`kind` 為分類、`case` 為案例 ID。

```js
{
  id: 'q15', knowledge: 'phishing', kind: '網路釣魚', case: 'c4',
  title: '收到來源不明的通知，應先如何查證？',
  options: ['直接回覆', '自行開啟官方服務', '轉傳通知', '提供驗證碼'],
  answer: 1,
  explain: '應從已知官方入口獨立查證。'
}
```

題庫數量會自動進入正式測驗分母；首頁的題數介紹是靜態文字，修改後請同步更新。不要重複使用舊 ID；若刪改既有題目或答案，建議另行設計資料版本遷移，避免歷史正確率與題庫不一致。

### 修改其他資料

- 知識：`knowledge-data.js`，更新 title、desc、warning、protect、action、source（名稱及網址）、sim、case。
- 案例：`cases-data.js`，核對日期與報導，區分實際損失與攔阻、總額與單人金額。新增時保留來源及教學分析欄位；不要重現詐騙話術或識別資料。
- 情境：`simulation-data.js`，steps 為多步驟陣列，message、prompt、options、answer、explain；避免真實付款、連結及輸入欄位。首頁、成果頁的情境數量文字需隨數量更新。
- 快速挑戰：`challenge-data.js`，每次抽五題，題庫至少保留五題。
- 配色：`css/style.css` 的 `:root`；互動按鈕等在 `css/components.css`。
- 導覽及頁尾為各 HTML 的靜態共用版型；修改導覽時須同步八頁，這樣不需要 fetch，也能直接開啟網頁預覽。

## 8. 測試限制

請閱讀 TEST-REPORT.md。實際 Chromium 內嵌測試已執行；真實 HTTP 導覽、瀏覽器原生跨頁 localStorage、iOS Safari 及部署後網址未完成驗證。部署後請依驗收清單再測。
