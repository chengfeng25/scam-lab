# 學習回顧維護
1. `Review.snapshot(q,i,meta)`：以穩定選項 ID 對應內容，保留題名、對話、選擇文字、風險、獨立理由、防護行動、建議選項及相關內容。新版題庫仍 contentVersion:25，因題目未改版；介面版本 26。
2. `safe` 不進回顧本；`check`、`uncertain`、`risk` 進回顧本。計數將 uncertain 與 check 合併為需查證，但卡片明確區分。
3. 完整五題結束時以 session id 防重複、保存 snapshots；故事逐階段快照以 session 保存歷史。故事再次探索使用獨立的暫存 practice，原始完成紀錄不覆寫。
4. `quick:<題目ID>`、`story:<故事ID>:<階段ID>` 去重，若更晚的不安全選擇則更新內容並重置已複習。舊版無階段 ID 使用 legacy-index，避免把不同版本的故事錯誤混合。已複習由使用者手動設定。
5. `challenge.html?review=f1&version=25` 開指定題；`simulation.html?reviewStory=parcel` 從故事開端保留上下文。單題複習不新增五題完整紀錄；安全選擇不會自動抹去之前回顧內容，可自行標記已複習。
6. `challenge.html?history=<id>` 查看歷史結果。未保存逐題資料時顯示缺失通知。回顧本只列有真實記錄的選擇；不捏造答案。
7. 新版所有文字經 textContent 建立 DOM。不要將資料拼接進 innerHTML。不要用畫面顯示序號判斷答案，不加入分數、排名或能力等級。
