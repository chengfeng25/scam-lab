# 本機儲存遷移
保留 `scamLab.v2.learning` 與 `version:2`，新增 `reviewSchema:26`、`reviewBook:{}`、`storyHistory:[]`、`reviewMigrated26`。原 history、activeQuiz、challenge、challengeHistory、simulations 完整保留。每個新快速紀錄含 startedAt、finishedAt、timed、expired、ids、records、optionRecords、snapshots。故事記錄新增 snapshots；storyHistory 保存 session、storyId、title、finishedAt、practice 及 snapshots。

`Review.quick()` 與 `Review.story()` 以 contentVersion 分辨 V2.5 或 V2.4.1 原始資料；若存在穩定 optionId，優先以 ID 解析，不能辨認時不猜測。歷史快照在結果頁首次遷移，按日期更新 reviewBook，不重置較新的已複習狀態。舊紀錄未提供完整選擇時，只呈現已有資訊。遷移旗標防重複；新紀錄完成時直接更新。

儲存不可用、JSON 無法解析或主要容器錯誤：顯示提醒，頁面內暫存；損毀的原字串不自動覆寫。儲存空間不足：保留記憶體狀態及舊儲存，顯示警告。手動清除經確認後僅刪除本站原 key。不同 origin 或瀏覽器不會同步。真實 iOS Safari、容量限制、並行分頁尚未完整驗證。
