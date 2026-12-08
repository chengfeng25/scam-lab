# V2.6 防詐小偵探角色規範
原創 SVG，無外部素材。圓角頭型、薄荷色偵探帽、深海藍制服、盾牌識別、約 1:1 頭身比例；線條圓端。色彩 #172D40、#72E7B4、#FFDDBE、#B4D8EC、#F7CA72。透明背景 250×240 viewBox，禁止拉伸、嘲笑、懲罰或暗示未作答答案。

| 狀態 ID / 檔名 | 用途 |
|---|---|
| welcome | 首頁歡迎 |
| start | 開始快速體驗 |
| think | 等待選擇 |
| observe | 故事資訊閱讀 |
| verify | 查證提示素材 |
| uncertain | 資訊不足 |
| remind | 尚需查證 |
| warning | 風險行動提示 |
| affirm | 肯定較安全行動 |
| explain | 防護解析素材 |
| protect | 安全防護素材 |
| help | 資源入口 |
| review | 完成摘要及紀錄 |
| encourage | 空篩選提示 |
| summary | 故事完成 |
| empty | 回顧本空狀態 |

素材均在 assets/illustrations/mascot/。verify、explain、protect 為可重用備用素材，未強制每款在主要流程出現。Review.mascot() 統一管理 alt、路徑與失敗隱藏；角色不負責判定風險。
